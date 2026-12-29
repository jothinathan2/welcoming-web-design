import { useState, type FormEvent } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type { SupabaseClient } from "@supabase/supabase-js";
import { format } from "date-fns";
import { BookHeart, CalendarDays, Heart, LoaderCircle, LockKeyhole, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { supabase } from "@/integrations/supabase/client";
import { prayerRequestSchema } from "@/lib/prayer-request-validation";

type PrayerRequestRow = {
  id: string;
  requester_name: string | null;
  request_text: string;
  is_anonymous: boolean;
  created_at: string;
};

const prayerRequestsDb = supabase as unknown as SupabaseClient;

const PrayerRequests = () => {
  const queryClient = useQueryClient();
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [anonymous, setAnonymous] = useState(true);
  const [sharePublicly, setSharePublicly] = useState(false);
  const [formError, setFormError] = useState("");
  const [submissionMessage, setSubmissionMessage] = useState("");

  const { data: requests = [], isLoading, isError, refetch } = useQuery({
    queryKey: ["prayer-requests"],
    queryFn: async () => {
      const { data, error } = await prayerRequestsDb
        .from("prayer_requests")
        .select("id, requester_name, request_text, is_anonymous, created_at")
        .eq("status", "approved")
        .eq("share_publicly", true)
        .order("created_at", { ascending: false })
        .limit(50);

      if (error) throw error;
      return (data ?? []) as PrayerRequestRow[];
    },
  });

  const submitRequest = useMutation({
    mutationFn: async (values: { name: string | null; message: string; anonymous: boolean; sharePublicly: boolean }) => {
      const { error } = await prayerRequestsDb.from("prayer_requests").insert({
        requester_name: values.anonymous ? null : values.name,
        request_text: values.message,
        is_anonymous: values.anonymous,
        share_publicly: values.sharePublicly,
      });

      if (error) throw error;
    },
    onSuccess: async (_, values) => {
      await queryClient.invalidateQueries({ queryKey: ["prayer-requests"] });
      setSubmissionMessage(
        values.sharePublicly
          ? "Your request is with our prayer team. It will appear here after it has been reviewed and approved."
          : "Your private prayer request is with our prayer team and will not be posted on the public board.",
      );
      setName("");
      setMessage("");
      setAnonymous(true);
      setSharePublicly(false);
    },
    onError: () => {
      setFormError("We couldn't send your request just now. Please try again.");
    },
  });

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFormError("");
    setSubmissionMessage("");

    const result = prayerRequestSchema.safeParse({ name, message, anonymous, sharePublicly });
    if (!result.success) {
      setFormError(result.error.issues[0]?.message ?? "Please check your prayer request.");
      return;
    }

    submitRequest.mutate({
      name: result.data.anonymous ? null : result.data.name?.trim() ?? null,
      message: result.data.message,
      anonymous: result.data.anonymous,
      sharePublicly: result.data.sharePublicly,
    });
  };

  return (
    <div>
      <section className="border-b border-border bg-card py-14 sm:py-20">
        <div className="container text-center">
          <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary">
            <BookHeart className="h-6 w-6" aria-hidden="true" />
          </div>
          <p className="font-heading text-sm font-bold uppercase tracking-[0.18em] text-primary">You are not alone</p>
          <h1 className="mt-2 font-heading text-4xl font-extrabold uppercase tracking-tight text-foreground sm:text-5xl">
            Prayer Requests
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
            Share what is on your heart, or join us in praying for others in our community.
          </p>
        </div>
      </section>

      <section className="container py-12 sm:py-16">
        <div className="grid items-start gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-10">
          <div className="rounded-2xl border border-border bg-card p-6 shadow-sm sm:p-8">
            <div className="mb-6 flex items-start gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <Heart className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <h2 className="font-heading text-2xl font-bold">Share a Prayer</h2>
                <p className="mt-1 text-sm text-muted-foreground">Our ministry team would be honored to pray with you.</p>
              </div>
            </div>

            {submissionMessage ? (
              <div role="status" className="rounded-xl border border-primary/30 bg-primary/10 p-5">
                <p className="font-semibold text-foreground">Thank you for sharing.</p>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{submissionMessage}</p>
                <Button type="button" variant="outline" className="mt-5" onClick={() => setSubmissionMessage("")}>
                  Send another request
                </Button>
              </div>
            ) : (
              <form className="space-y-5" onSubmit={handleSubmit} noValidate>
                {!anonymous && (
                  <div className="space-y-2">
                    <label htmlFor="prayer-name" className="text-sm font-medium">Your name</label>
                    <input
                      id="prayer-name"
                      type="text"
                      value={name}
                      onChange={(event) => setName(event.target.value)}
                      maxLength={80}
                      autoComplete="name"
                      required={!anonymous}
                      className="w-full rounded-xl border border-input bg-background px-4 py-3 text-sm outline-none transition-colors focus:border-primary focus:ring-1 focus:ring-primary"
                      placeholder="Name shown with your request"
                    />
                  </div>
                )}

                <div className="space-y-2">
                  <label htmlFor="prayer-message" className="text-sm font-medium">How can we pray for you?</label>
                  <textarea
                    id="prayer-message"
                    value={message}
                    onChange={(event) => setMessage(event.target.value)}
                    maxLength={1500}
                    rows={6}
                    required
                    className="w-full resize-y rounded-xl border border-input bg-background px-4 py-3 text-sm leading-relaxed outline-none transition-colors focus:border-primary focus:ring-1 focus:ring-primary"
                    placeholder="Share as much or as little as you feel comfortable sharing..."
                    aria-describedby="prayer-message-count"
                  />
                  <p id="prayer-message-count" className="text-right text-xs text-muted-foreground">{message.length}/1500</p>
                </div>

                <div className="space-y-4 rounded-xl border border-border bg-background/50 p-4">
                  <label htmlFor="prayer-anonymous" className="flex cursor-pointer items-start gap-3 text-sm">
                    <Checkbox
                      id="prayer-anonymous"
                      checked={anonymous}
                      onCheckedChange={(checked) => setAnonymous(checked === true)}
                    />
                    <span>
                      <span className="block font-medium">Send anonymously</span>
                      <span className="mt-0.5 block text-muted-foreground">Your name will not be attached to the request.</span>
                    </span>
                  </label>
                  <div className="h-px bg-border" />
                  <label htmlFor="prayer-share" className="flex cursor-pointer items-start gap-3 text-sm">
                    <Checkbox
                      id="prayer-share"
                      checked={sharePublicly}
                      onCheckedChange={(checked) => setSharePublicly(checked === true)}
                    />
                    <span>
                      <span className="block font-medium">Allow this request on the public prayer board</span>
                      <span className="mt-0.5 block text-muted-foreground">It will only be posted after review and approval.</span>
                    </span>
                  </label>
                </div>

                <div className="flex items-start gap-2 text-xs leading-relaxed text-muted-foreground">
                  <LockKeyhole className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
                  <p>Requests are reviewed by the ministry team. Only requests you approve for sharing can appear publicly.</p>
                </div>

                {formError && <p role="alert" className="text-sm text-destructive">{formError}</p>}

                <Button type="submit" size="lg" className="w-full" disabled={submitRequest.isPending}>
                  {submitRequest.isPending ? <LoaderCircle className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
                  {submitRequest.isPending ? "Sending..." : "Send Prayer Request"}
                </Button>
              </form>
            )}
          </div>

          <div>
            <div className="mb-6 flex items-end justify-between gap-4">
              <div>
                <p className="mb-1 font-heading text-xs font-bold uppercase tracking-[0.16em] text-primary">Pray with us</p>
                <h2 className="font-heading text-2xl font-bold sm:text-3xl">Prayer Board</h2>
              </div>
              <p className="hidden items-center gap-1.5 text-xs text-muted-foreground sm:flex">
                <LockKeyhole className="h-3.5 w-3.5" aria-hidden="true" /> Approved requests only
              </p>
            </div>

            {isLoading ? (
              <div role="status" className="rounded-2xl border border-border bg-card p-8 text-center text-sm text-muted-foreground">
                <LoaderCircle className="mx-auto mb-3 h-5 w-5 animate-spin text-primary" aria-hidden="true" />
                Loading prayer requests...
              </div>
            ) : isError ? (
              <div className="rounded-2xl border border-border bg-card p-8 text-center">
                <p className="text-sm text-muted-foreground">Prayer requests could not be loaded right now.</p>
                <Button variant="outline" size="sm" className="mt-4" onClick={() => void refetch()}>Try again</Button>
              </div>
            ) : requests.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-border bg-card/60 px-6 py-12 text-center">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                  <Heart className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="mt-4 font-heading text-lg font-bold">A place to pray together</h3>
                <p className="mx-auto mt-2 max-w-sm text-sm leading-relaxed text-muted-foreground">
                  Approved prayer requests will appear here. You can share yours using the form.
                </p>
              </div>
            ) : (
              <div className="space-y-4" aria-live="polite">
                {requests.map((request) => (
                  <article key={request.id} className="rounded-2xl border border-border bg-card p-5 transition-colors hover:border-primary/40 sm:p-6">
                    <p className="whitespace-pre-wrap break-words text-sm leading-relaxed text-foreground">{request.request_text}</p>
                    <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4 text-xs text-muted-foreground">
                      <span className="font-medium text-primary">
                        {request.is_anonymous ? "Anonymous" : request.requester_name || "Community member"}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <CalendarDays className="h-3.5 w-3.5" aria-hidden="true" />
                        {format(new Date(request.created_at), "MMM d, yyyy")}
                      </span>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};

export default PrayerRequests;