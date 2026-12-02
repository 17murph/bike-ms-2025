"use client"

import Link from "next/link"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { MobileTextButton } from "@/components/mobile-text-button"
import { Bike, Heart, Users, ExternalLink, MapPin, Calendar, Info } from 'lucide-react'

import { useEffect } from "react"
import { BackToTopButton } from "@/components/back-to-top-button"
import { SocialMediaLinks } from "@/components/social-media-links"
import { TeamSpanishBeerPassport } from "@/components/team-spanish-beer-passport"
import { TsbPhotoAlbum } from "@/components/tsb-photo-album"

export default function TeamSpanishBeer() {
  // Set metadata via useEffect to avoid server-side rendering issues
  useEffect(() => {
    document.title = "Team Spanish Beer: Passport Cyclists | Bike MS"
  }, [])

  return (
    <div className="min-h-screen bg-white relative">
      <style jsx>{`
        @keyframes tsbFadeUp {
          from {
            opacity: 0;
            transform: translateY(16px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .tsb-hero-fade {
          animation: tsbFadeUp 0.7s cubic-bezier(0.22, 1, 0.36, 1) both;
        }
        .tsb-hero-image-fade {
          animation: tsbFadeUp 0.9s cubic-bezier(0.22, 1, 0.36, 1) 0.15s both;
        }
        .tsb-hero-image {
          /* Intersect a radial feather with horizontal + vertical edge fades so every
             edge (including the bright right column) melts into the dark section. */
          -webkit-mask-image: radial-gradient(115% 125% at 50% 45%, #000 42%, transparent 86%),
            linear-gradient(to right, transparent 0%, #000 9%, #000 91%, transparent 100%),
            linear-gradient(to bottom, transparent 0%, #000 10%, #000 90%, transparent 100%);
          -webkit-mask-composite: source-in;
          mask-image: radial-gradient(115% 125% at 50% 45%, #000 42%, transparent 86%),
            linear-gradient(to right, transparent 0%, #000 9%, #000 91%, transparent 100%),
            linear-gradient(to bottom, transparent 0%, #000 10%, #000 90%, transparent 100%);
          mask-composite: intersect;
        }
        @media (prefers-reduced-motion: reduce) {
          .tsb-hero-fade,
          .tsb-hero-image-fade {
            animation: none;
          }
        }
      `}</style>
      <Navigation />

      <main>
        {/* Premium full-width hero */}
        <section className="relative w-full bg-gradient-to-b from-neutral-950 via-neutral-900 to-neutral-950">
          {/* soft ambient glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-1/2 bg-[radial-gradient(60%_60%_at_50%_0%,rgba(249,115,22,0.14),transparent_70%)]"
          />

          <div className="relative mx-auto max-w-5xl px-6 pt-16 pb-24 sm:pt-20">
            <div className="tsb-hero-fade text-center">
              <span className="inline-block text-xs font-semibold uppercase tracking-[0.25em] text-orange-400/90">
                The Other Side of MS
              </span>
              <h1 className="mt-4 text-balance text-4xl font-semibold leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-6xl">
                Team Spanish Beer
                <span className="mt-2 block text-orange-500">Passport Cyclists</span>
              </h1>
              <p className="mx-auto mt-6 max-w-xl text-pretty text-base leading-relaxed text-neutral-400 sm:text-lg">
                Riding together across the country to end MS — 100% of every donation goes directly to the National
                MS Society.
              </p>
            </div>

            {/* Focal image — black background blends into the page via screen blend + edge fade */}
            <figure className="tsb-hero-image-fade tsb-hero-image relative mx-auto mt-12 w-full max-w-3xl -mb-12">
              <img
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/TSB-ObbAELza6xA9Fd1zUOtfe2INuszMBc.jpg"
                alt="Team Spanish Beer cyclists in their team jerseys"
                className="block w-full object-cover mix-blend-screen"
              />
            </figure>
          </div>
        </section>

        <div className="container mx-auto px-4 pt-16 pb-6">
          <div className="max-w-4xl mx-auto space-y-6">
            {/* Our Mission Section */}
            <section className="py-6">
              <div className="container mx-auto px-4">
                <h2 className="text-3xl font-bold text-primary mb-4">Team Spanish Beer</h2>
                <div className="prose max-w-none">
                  <p className="my-2">
                    Team Spanish Beer, in partnership with The Other Side of MS, exists for one reason: To make sure no one living with MS feels invisible. Every mile we ride and every story we share comes back to that belief.
                  </p>
                  <p className="my-2">
                    Team Spanish Beer is a North Florida Bike MS team and a member of The Other Side of MS Passport Collection. Our Passport cyclists, known within the Collection as Imports, carry Team Spanish Beer beyond our home rides and into Bike MS events across the country.
                  </p>
                  <p className="my-2">
                    MS is often invisible. What someone sees from the outside does not always tell them what is happening on the other side. Our jersey carries the same idea. Team Spanish Beer is on the front, our visible identity and our home team. The Other Side of MS is on the back, representing the stories, symptoms, and realities people may never see unless someone chooses to share them.
                  </p>
                  <p className="my-2">
                    This is not about recognition. It is about responsibility, and we believe that sense of responsibility can inspire others. By riding together, mentoring new cyclists, and sharing our experiences through The Other Side of MS podcast, we hope to encourage more riders to discover what is possible and continue growing the Bike MS community.
                  </p>
                  <p className="my-2">
                    Our purpose is simple. Build community. Support local chapters. Tell honest stories. Raise more funds for the National MS Society. Above all, remind every person affected by MS that they are never riding alone.
                  </p>
                </div>
              </div>
            </section>

            <div id="donate" className="-mt-8 scroll-mt-28">
              <TeamSpanishBeerPassport />
            </div>

            <section className="py-4">
              <div className="container mx-auto px-4">
                {/* Featured Ride */}
                <div className="max-w-2xl mx-auto">
                  <h2 className="text-2xl md:text-3xl font-bold text-primary mb-2 text-center">Our Home Ride</h2>
                  <p className="text-gray-600 text-center mb-6 leading-relaxed">
  Bike MS: Cycle to the Shore is our home ride. Photos and videos from this year&apos;s ride, Oct. 3/4,
  2026 - Daytona.
  </p>

                  <div className="mb-8 grid grid-cols-1 gap-6 sm:grid-cols-2">
                    <TsbPhotoAlbum
                      title="Bike MS: Cycle to the Shore 2026"
                      cover={{
                        src: "/images/cts-2026-12.jpg",
                        alt: "Large group of Team Spanish Beer riders cheering and giving thumbs up at dawn before the ride",
                        caption: "Bike MS: Cycle to the Shore 2026 Team Spanish Beer",
                      }}
                      photos={[
                        {
                          src: "/images/tsb-finish-day-2.jpg",
                          alt: "Team Spanish Beer riders wearing finisher medals and cheering in front of the Bike MS finish arch",
                          caption: "Team Spanish Beer at the Day 2 finish",
                        },
                        {
                          src: "/images/tsb-marineland-start-2026.jpg",
                          alt: "Eleven Team Spanish Beer riders in matching blue jerseys posing with their bikes under palm trees at the Marineland start",
                          caption: "Team Spanish Beer, Marineland Start",
                        },
                        {
                          src: "/images/tsb-lifeguards-enhanced.jpg",
                          alt: "Team Spanish Beer cyclists in blue jerseys with their bikes, posing alongside Flagler Beach Rescue lifeguards in red on a beach boardwalk",
                          caption: "Part of Team Spanish Beer with the Flagler Beach Rescue Lifeguards",
                        },
                        {
                          src: "/images/casey-curt-day-2.jpg",
                          alt: "Casey in a Team Spanish Beer jersey and Curt in a Bike MS Passport Club jersey smiling on a beach boardwalk at sunrise",
                          caption: "Casey and Curt before the start of Day 2",
                        },
                        {
                          src: "/images/selena-curt-enhanced.jpg",
                          alt: "Selena in an I Ride with MS Team Spanish Beer jersey high-fiving Curt as they ride their bikes toward the finish",
                          caption: "Selena and Curt (both \"I Ride with MS\" cyclists) cross Day 1. Curt is also a Passport cyclist from Wisconsin.",
                          positionClassName: "object-[center_35%]",
                        },
                        {
                          src: "/images/tsb-crosses-finish-day-1-enhanced.jpg",
                          alt: "Team Spanish Beer riders in blue jerseys cycling along the beach boardwalk toward the Day 1 finish",
                          caption: "Team Spanish Beer Crosses Finish Line Day 1",
                        },
                        {
                          src: "/images/tsb-finish-day-1.jpg",
                          alt: "A young girl high-fives a Team Spanish Beer rider as the team rides along the beach boardwalk to the finish",
  caption: "Team Spanish Beer crossing the Day 1 finish",
  showFullPhoto: true,
                        },
                        {
                          src: "/images/curt-selena-finish-day-1.jpg",
                          alt: "Curt pumping his fist and Selena smiling on her orange bike as they ride away from the Bike MS arch",
  caption: "Curt and Selena crossing the Day 1 finish",
  showFullPhoto: true,
                        },
                        {
                          src: "/images/andrew-selena-finish-day-1.jpg",
                          alt: "Andrew in a yellow helmet leads Selena, who waves from her orange bike, along the beach boardwalk",
                          caption: "Andrew and Selena crossing the Day 1 finish",
                          positionClassName: "object-[center_70%]",
                        },
                        {
                          src: "/images/cts-2026-12.jpg",
                          alt: "Large group of Team Spanish Beer riders cheering and giving thumbs up at dawn before the ride",
                          caption: "Bike MS: Cycle to the Shore 2026 Team Spanish Beer",
                        },
                        {
                          src: "/images/cts-2026-16.jpg",
                          alt: "Team Spanish Beer rider laughing with teammates near the orange start arch",
                          caption: "Bike MS: Cycle to the Shore 2026 Team Spanish Beer",
                        },
                        {
                          src: "/images/cts-2026-10.jpg",
                          alt: "Team Spanish Beer rider speaking into a microphone to a crowd of cyclists",
                          caption: "Bike MS: Cycle to the Shore 2026 Team Spanish Beer",
                          showFullPhoto: true,
                        },
                        {
                          src: "/images/cts-2026-11.jpg",
                          alt: "Team Spanish Beer rider with an orange bike being interviewed by a TV news reporter",
                          caption: "Bike MS: Cycle to the Shore 2026 Team Spanish Beer",
                        },
                        {
                          src: "/images/cts-2026-9.jpg",
                          alt: "Team Spanish Beer riders rolling out past the blue start arch",
                          caption: "Bike MS: Cycle to the Shore 2026 Team Spanish Beer",
                        },
                        {
                          src: "/images/cts-2026-18.jpg",
                          alt: "Team Spanish Beer riders leaving the start area alongside other cyclists",
                          caption: "Bike MS: Cycle to the Shore 2026 Team Spanish Beer",
                          showFullPhoto: true,
                        },
                        {
                          src: "/images/cts-2026-17.jpg",
                          alt: "Four Team Spanish Beer riders cycling along a sidewalk lined with palm trees",
                          caption: "Bike MS: Cycle to the Shore 2026 Team Spanish Beer",
                        },
                        {
                          src: "/images/cts-2026-3.jpg",
                          alt: "Line of Team Spanish Beer riders crossing the Bridge of Lions in St. Augustine",
                          caption: "Bike MS: Cycle to the Shore 2026 Team Spanish Beer",
                        },
                        {
                          src: "/images/cts-2026-matt-thompson.jpg",
                          alt: "Team Spanish Beer rider waving to the camera while crossing the Bridge of Lions",
                          caption: "Bike MS: Cycle to the Shore 2026 Team Spanish Beer",
                        },
                        {
                          src: "/images/cts-2026-4.jpg",
                          alt: "Two Team Spanish Beer riders on the bridge, one pointing and laughing and one waving",
                          caption: "Bike MS: Cycle to the Shore 2026 Team Spanish Beer",
                        },
                        {
                          src: "/images/cts-2026-6.jpg",
                          alt: "Two Team Spanish Beer riders on the bridge, one flashing a peace sign",
                          caption: "Bike MS: Cycle to the Shore 2026 Team Spanish Beer",
                        },
                        {
                          src: "/images/cts-2026-5.jpg",
                          alt: "Smiling Team Spanish Beer rider giving a thumbs up on the bridge",
                          caption: "Bike MS: Cycle to the Shore 2026 Team Spanish Beer",
                          showFullPhoto: true,
                        },
                        {
                          src: "/images/cts-2026-7.jpg",
                          alt: "Team Spanish Beer rider in a yellow helmet grinning while riding over the bridge",
                          caption: "Bike MS: Cycle to the Shore 2026 Team Spanish Beer",
                          showFullPhoto: true,
                        },
                        {
                          src: "/images/cts-2026-8.jpg",
                          alt: "Team Spanish Beer rider in a button-up team jersey riding over the bridge",
                          caption: "Bike MS: Cycle to the Shore 2026 Team Spanish Beer",
                          showFullPhoto: true,
                        },
                        {
                          src: "/images/cts-2026-13.jpg",
                          alt: "Three smiling Team Spanish Beer riders approaching the finish",
                          caption: "Bike MS: Cycle to the Shore 2026 Team Spanish Beer",
                        },
                        {
                          src: "/images/cts-2026-15.jpg",
                          alt: "Team Spanish Beer rider smiling as he rides past the Bike MS finish banner",
                          caption: "Bike MS: Cycle to the Shore 2026 Team Spanish Beer",
                          showFullPhoto: true,
                        },
                        {
                          src: "/images/cts-2026-14.jpg",
                          alt: "Team Spanish Beer rider cheering and waving a towel overhead as she reaches the finish",
                          caption: "Bike MS: Cycle to the Shore 2026 Team Spanish Beer",
                          showFullPhoto: true,
                        },
                      ]}
                    />
                    <TsbPhotoAlbum
                      title="Bike MS: Boston 2026"
                      cover={{
                        src: "/images/boston-3.jpeg",
                        alt: "Six Team Spanish Beer riders in team jerseys posing in front of a blue Bike MS banner",
                        caption: "Boston Bike MS 2026",
                      }}
                      photos={[
                        {
                          src: "/images/boston-3.jpeg",
                          alt: "Six Team Spanish Beer riders in team jerseys posing in front of a blue Bike MS banner",
                          caption: "Boston Bike MS 2026",
                        },
                        {
                          src: "/images/boston-1.jpg",
                          alt: "Seven team members in casual clothes smiling on the deck of a boat with the ocean behind them",
                          caption: "Boston Bike MS 2026",
                        },
                        {
                          src: "/images/boston-2.jpeg",
                          alt: "Seven riders in matching blue jerseys wearing finisher medals outdoors",
                          caption: "Boston Bike MS 2026",
                          positionClassName: "object-[center_40%]",
                        },
                        {
                          src: "/images/boston-4.jpeg",
                          alt: "Riders lined up at the start arch in bright morning sun, one wearing a Spanish Beer jersey",
                          caption: "Boston Bike MS 2026",
                        },
                        {
                          src: "/images/boston-5.jpeg",
  alt: "Group selfie of the team in a crowded bar, one member wearing a Red Sox jersey",
  caption: "Boston Bike MS 2026",
  },
  {
  src: "/images/boston-6.jpeg",
  alt: "Team riders pedaling up a misty, tree-lined road",
  caption: "Boston Bike MS 2026",
  },
  {
  src: "/images/boston-7.jpeg",
  alt: "Five Team Spanish Beer riders standing with their bikes beside the ocean on a hazy day",
  caption: "Boston Bike MS 2026",
  },
  {
  src: "/images/boston-8.jpg",
  alt: "Five riders rolling under the finish arch at dusk with streetlights glowing",
  caption: "Boston Bike MS 2026",
  },
  ]}
                    />
                  </div>

                  <div className="mb-8 grid grid-cols-1 gap-6 sm:grid-cols-2">
                    {[
                      { id: "uZq6f4LOYKk", title: "Day 1 — Bike MS: Cycle to the Shore 2026" },
                      { id: "u0XhZPCt8Nk", title: "Day 2 — Bike MS: Cycle to the Shore 2026" },
                    ].map((video) => (
                      <figure key={video.id} className="overflow-hidden rounded-2xl bg-white shadow-md ring-1 ring-gray-200/80 transition-shadow duration-300 hover:shadow-xl">
                        <div className="aspect-video w-full bg-gray-900">
                          <iframe
                            src={`https://www.youtube-nocookie.com/embed/${video.id}?rel=0`}
                            title={video.title}
                            className="h-full w-full"
                            loading="lazy"
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                            referrerPolicy="strict-origin-when-cross-origin"
                            allowFullScreen
                          />
                        </div>
                        <figcaption className="flex flex-col gap-1 border-t border-gray-100 px-5 py-4">
                          <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-blue-600">Video</span>
                          <span className="text-sm leading-relaxed text-gray-800">{video.title}</span>
                        </figcaption>
                      </figure>
                    ))}
                  </div>

                  <div className="bg-white rounded-xl overflow-hidden shadow-md border border-gray-100 transition-all duration-300 hover:shadow-lg">
                    <div className="bg-gradient-to-r from-blue-500 to-blue-600 text-white px-6 py-4">
                      <div className="flex items-center justify-center gap-2">
                        <Bike className="w-5 h-5" />
                        <h3 className="font-bold text-xl text-center">Bike MS: Cycle to the Shore</h3>
                      </div>
                      <p className="text-center text-sm text-blue-50 mt-1">
                        Team Spanish Beer — Home Ride
                      </p>
                    </div>
                    <div className="p-6">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="flex items-center gap-3 rounded-lg bg-gray-50 p-4">
                          <MapPin className="w-5 h-5 text-blue-500 flex-shrink-0" />
                          <div>
                            <p className="text-xs font-medium uppercase tracking-wide text-gray-500">Location</p>
                            <p className="font-semibold text-gray-800">Daytona, FL</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-3 rounded-lg bg-gray-50 p-4">
                          <Calendar className="w-5 h-5 text-blue-500 flex-shrink-0" />
                          <div>
                            <p className="text-xs font-medium uppercase tracking-wide text-gray-500">Date</p>
                            <p className="font-semibold text-gray-800">Oct 3/4, 2026</p>
                          </div>
                        </div>
                      </div>
                      <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-3">
                        <a
                          href="https://events.nationalmssociety.org/2776"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-blue-500 text-white rounded-md hover:bg-blue-600 transition-all duration-300 font-medium shadow-sm hover:shadow-md w-full sm:w-auto"
                        >
                          <ExternalLink className="w-5 h-5" />
                          <span>Event Details</span>
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            <div className="prose prose-lg max-w-none">
              <h2 className="mt-4 mb-2">Why We Ride</h2>

              <div className="flex justify-start my-3">
                <Link
                  href="https://events.nationalmssociety.org/index.cfm?fuseaction=cms.page&id=1227&eventGroupID=5D8E661A-FD97-846A-4224AE4CFDCC4BAA&cmsContentSetID=24FE9BE9-DB92-A369-C8DB6AF2F89959A0"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 bg-white border-2 border-red-500 text-red-600 rounded-md hover:bg-red-500 hover:text-white transition-all duration-300 font-medium shadow-sm hover:shadow-md"
                >
                  <ExternalLink className="w-5 h-5" />
                  <span>Official About Bike MS Page</span>
                </Link>
              </div>

              <blockquote className="my-3 border-l-4 border-primary pl-4 italic">
                &ldquo;Bike MS&reg; is the 7th largest peer-to-peer charity series in the country. Our community has
                raised an incredible $1.4 billion to fuel the National Multiple Sclerosis Society&rsquo;s mission to
                cure MS while empowering people affected by MS to live their best lives. While there are many rides, we
                all have one destination: a world free of MS.&rdquo;
              </blockquote>
              <p className="my-3 text-sm text-gray-500 not-italic">
                &mdash; Source:{" "}
                <Link
                  href="https://events.nationalmssociety.org/pages/1236?cmsContentSetID=24FE9BE9-DB92-A369-C8DB6AF2F89959A0&eventGroupID=5D8E661A-FD97-846A-4224AE4CFDCC4BAA"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary underline underline-offset-2 hover:text-primary/80 transition-colors"
                >
                  National MS Society
                </Link>
              </p>

              <div className="bg-blue-50 p-4 rounded-lg my-4">
                <h3 className="flex items-center gap-2 text-xl font-bold mb-2">
                  <Heart className="text-red-500" /> The Impact of Bike MS
                </h3>
                <ul className="list-disc pl-6 space-y-0.5">
                  <li>Funds critical MS research and programs</li>
                  <li>Raises awareness about multiple sclerosis</li>
                  <li>Creates a community of support for those affected by MS</li>
                  <li>Drives breakthroughs in treatments and care</li>
                  <li>Brings hope to the 2.8 million people worldwide living with MS</li>
                </ul>
              </div>

              <div className="flex justify-center my-8">
                <a
                  href="https://events.nationalmssociety.org/teams/TeamSpanishBeer2026"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-red-500 text-white rounded-md hover:bg-red-600 transition-all duration-300 font-medium shadow-sm hover:shadow-md text-lg"
                >
                  <Users className="w-5 h-5" />
                  <span>Donate to Team Spanish Beer</span>
                </a>
              </div>

              <h2 className="mt-4 mb-2">Unlock More Rides, More Impact – The Bike MS Passport Program</h2>
              <p className="my-2">
                The Bike MS Passport Program is an exclusive benefit for top fundraisers who raise $5,000 or more in a
                calendar year. This program allows these dedicated cyclists to participate in any Bike MS event the
                following year without meeting the fundraising minimum.
              </p>
              <p className="my-2">
                <strong>How It Works:</strong> Once you raise $5,000 or more in a calendar year, you&apos;ll
                automatically qualify for the Passport Program the following year. You&apos;ll receive a special Passport
                designation that allows you to register for any Bike MS event nationwide without having to meet the
                fundraising minimum for that event.
              </p>
              <p className="my-2">
                <strong>Benefits Include:</strong>
              </p>
              <ul className="list-disc pl-6 space-y-0.5 mb-3">
                <li>Registration in any Bike MS event without meeting the fundraising minimum</li>
                <li>Special Passport designation on your rider number</li>
                <li>Recognition at Bike MS events</li>
                <li>Opportunity to experience different Bike MS events across the country</li>
                <li>Ability to continue making an impact for the MS community nationwide</li>
              </ul>

              <div className="bg-blue-50 p-4 rounded-lg my-4">
                <h3 className="flex items-center gap-2 text-xl font-bold mb-2">
                  <MapPin className="text-primary" /> The Bike MS Passport Program
                </h3>
                <p className="mb-2">
                  This year, Passport riders will roll through scenic coastlines, mountain passes, and historic towns,
                  all united by one goal: a world free of MS.
                </p>
                <p className="mb-2">
                  If you&apos;re aiming for $5,000 or more in fundraising, you could be part of this incredible program.
                  Where will your Passport take you?
                </p>
                <p className="mb-2 font-medium text-primary">
                  Join us, push past your limits, and ride toward a future without MS.
                </p>
                <div className="mt-3 flex flex-wrap gap-3">
                  <a
                    href="https://events.nationalmssociety.org/index.cfm?fuseaction=cms.page&id=6788#accordion-tab-2-active"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 bg-white border-2 border-red-500 text-red-600 rounded-md hover:bg-red-500 hover:text-white transition-all duration-300 font-medium shadow-sm hover:shadow-md"
                  >
                    <Info className="w-5 h-5" />
                    <span>Learn More about the Bike MS Passport Program</span>
                  </a>
                  <Link
                    href="/about-bike-ms"
                    className="inline-flex items-center gap-2 px-4 py-2 bg-white border-2 border-red-500 text-red-600 rounded-md hover:bg-red-500 hover:text-white transition-all duration-300 font-medium shadow-sm hover:shadow-md"
                  >
                    <Users className="w-5 h-5" />
                    <span>Learn about our National Traveling Team</span>
                  </Link>
                </div>
              </div>
            </div>

            {/* Add Social Media Links */}
            <SocialMediaLinks />
          </div>
        </div>
      </main>

      <Footer />
      <BackToTopButton />
      <MobileTextButton />
    </div>
  )
}
