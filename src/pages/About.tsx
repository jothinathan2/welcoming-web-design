import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { BookOpen, Heart, Cross, Flame, Droplets, Crown, Infinity, Users, Globe } from "lucide-react";
import communityImage from "@/assets/community.jpg";

const beliefs = [
  {
    icon: Globe,
    title: "God",
    reference: "Deuteronomy 6:4; Matthew 28:19",
    description: "There is one God, eternally existent in three persons: God the Father, God the Son, and God the Holy Spirit.",
  },
  {
    icon: Cross,
    title: "Jesus Christ",
    reference: "John 3:16; Acts 1:9-11; Romans 1:3-6",
    description: "We believe in the deity of our Lord Jesus Christ, in His virgin birth, in His sinless life, in His miracles, in His vicarious and atoning death, in His bodily resurrection, in His ascension to the right hand of the Father, and in His personal future return to this earth in power and glory.",
  },
  {
    icon: Flame,
    title: "Holy Spirit",
    reference: "Titus 3:5",
    description: "Regeneration by the Holy Spirit is absolutely essential for personal salvation.",
  },
  {
    icon: BookOpen,
    title: "The Bible",
    reference: "2 Timothy 3:16",
    description: "The Bible is the inspired and only infallible and authoritative written Word of God.",
  },
  {
    icon: Heart,
    title: "Repentance",
    reference: "John 14:6",
    description: "The only means of being cleansed from sin is through repentance and faith in the precious blood of Christ.",
  },
  {
    icon: Droplets,
    title: "Baptism",
    reference: "Matthew 28:19",
    description: "We believe in water baptism by immersion.",
  },
  {
    icon: Flame,
    title: "Baptism in the Holy Spirit",
    reference: "Acts 2:4",
    description: "We believe that the baptism in the Holy Spirit is given to believers who ask for it.",
  },
  {
    icon: Crown,
    title: "Return of Christ",
    reference: "Matthew 24:30-31; Acts 1:10-11; 1 Thessalonians 4:16-17; Revelation 22:12",
    description: "We believe in the blessed hope—the imminent, visible, and glorious return of our Lord Jesus Christ to establish His Kingdom, judge the living and the dead, and reign in righteousness.",
  },
  {
    icon: Infinity,
    title: "Eternity",
    reference: "Revelation 20:11-15",
    description: "We believe in the resurrection of both the saved and the lost – the one to everlasting life and the other to everlasting damnation.",
  },
  {
    icon: Users,
    title: "Family",
    reference: "Ephesians 5:31-33; Ephesians 6:1-4; Hebrews 13:4; Matthew 19:5; Genesis 2:24",
    description: "We believe in the sacredness of marriage between one man and one woman and family commitment. We promote strong family values.",
  },
];

const About = () => {
  return (
    <div>
      {/* Header */}
      <section className="border-b border-border bg-card py-20">
        <div className="container text-center">
          <h1 className="font-heading text-5xl font-extrabold uppercase tracking-tight text-foreground">About Us</h1>
          <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
            Get to know the heart behind Nations To Light Ministries.
          </p>
        </div>
      </section>

      {/* About Prophet Joshva Blesson */}
      <section className="container py-20">
        <div className="grid items-center gap-12 md:grid-cols-2">
          <div className="overflow-hidden rounded-2xl">
            <img src={communityImage} alt="Prophet Joshva Blesson ministry" className="h-full w-full object-cover" />
          </div>
          <div>
            <p className="mb-2 font-heading text-sm font-semibold uppercase tracking-wider text-accent">About Prophet</p>
            <h2 className="font-heading text-4xl font-bold">Joshva Blesson</h2>
            <p className="mt-4 text-muted-foreground leading-relaxed">
              Raised in a godly Christian home, Prophet Joshva Blesson spent several years running from God until he had a life-changing encounter with Him at the age of 15, in 2013. During this encounter, God revealed His calling upon his life through a clear vision, declaring that he was called to be a prophet to the nations and to serve in ministry. In 2017, God once again confirmed and revealed His purpose concerning Joshva's life, further establishing the prophetic call upon him.
            </p>
            <p className="mt-3 text-muted-foreground leading-relaxed">
              In 2019, after recognizing and embracing the call of God upon his life, Joshva Blesson went to Berachah Prophetic Ministries with a desire to know God more deeply and grow in his understanding of His Word and calling. During that season, God confirmed His calling upon his life personally and through the ministry of several men and women of God.
            </p>
            <p className="mt-3 text-muted-foreground leading-relaxed">
              In 2021, Prophet Joshva Blesson fully surrendered himself to the work of God and began actively ministering the Gospel. He initially preached in local churches and on the streets of Tamil Nadu, India. As the Gospel was proclaimed, many lives were transformed, and numerous testimonies of healing and miracles began to emerge—including documented testimonies of the blind receiving their sight, the deaf hearing, and the lame walking.
            </p>
            <p className="mt-3 text-muted-foreground leading-relaxed">
              Over the years, God has expanded the ministry beyond local communities, opening doors for Prophet Joshva Blesson and Nations To Light Ministries to minister across different regions of India and beyond. We give all glory to God for every life transformed, every soul brought into a saving relationship with Jesus Christ, and every testimony of healing, restoration, and breakthrough. Nations To Light Ministries exists to carry the light of Christ to the nations and to see people encounter Jesus, be transformed by His Word, and fulfill God's purpose for their lives.
            </p>
          </div>
        </div>
      </section>

      {/* Our Beliefs */}
      <section className="bg-muted/40 py-20">
        <div className="container">
          <div className="mb-10 text-center">
            <p className="mb-2 font-heading text-sm font-semibold uppercase tracking-wider text-accent">What We Believe</p>
            <h2 className="font-heading text-4xl font-bold">Our Beliefs</h2>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {beliefs.map((belief, i) => (
              <div key={i} className="rounded-2xl border border-border bg-card p-6 text-center">
                <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-primary/10">
                  <belief.icon className="h-7 w-7 text-primary" />
                </div>
                <h3 className="font-heading text-lg font-semibold">{belief.title}</h3>
                <p className="mt-2 text-xs font-medium text-accent">{belief.reference}</p>
                <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{belief.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-primary py-16">
        <div className="container text-center">
          <h2 className="font-heading text-3xl font-bold text-primary-foreground">Come Visit Us This Sunday</h2>
          <p className="mx-auto mt-3 max-w-lg text-primary-foreground/80">We'd love to welcome you in person.</p>
          <Button variant="hero" size="xl" className="mt-6" asChild>
            <Link to="/contact">Plan Your Visit</Link>
          </Button>
        </div>
      </section>
    </div>
  );
};

export default About;
