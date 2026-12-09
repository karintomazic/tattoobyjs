"use client";

import { config } from "@fortawesome/fontawesome-svg-core";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

config.autoAddCss = false;
import {
  faClock,
  faEnvelope,
  faMapMarkerAlt,
} from "@fortawesome/free-solid-svg-icons";
import type { ReactNode } from "react";
import GeneralContainer from "../blocks/GeneralContainer";
import MainHeading from "../blocks/MainHeading";

interface ContactCardProps {
  title: string;
  icon?: ReactNode;
  children: ReactNode;
  href?: string;
}

export function ContactCard({
  title,
  icon,
  children,
  href,
}: ContactCardProps) {
  const CardContent = (
    <div
      className={`rounded-2xl bg-gray-100 p-10 h-full ${
        href
          ? "transition-transform duration-200 hover:scale-101 hover:shadow-lg cursor-pointer"
          : ""
      }`}
    >
      <h3 className="flex items-center gap-4 text-2xl font-semibold text-gray-900">
        {icon && <span className="text-xl text-brand">{icon}</span>}
        {title}
      </h3>
      <dl className="space-y-1 text-base text-gray-600 mt-8">{children}</dl>
    </div>
  );

  if (!href) return CardContent;
  const isExternal = href.startsWith("http");

  return (
    <a
      href={href}
      target={isExternal ? "_blank" : undefined}
      rel={isExternal ? "noopener noreferrer" : undefined}
      className="block h-full rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gray-900"
    >
      {CardContent}
      {isExternal && (
        <span className="sr-only"> (odpre se v novem zavihku)</span>
      )}
    </a>
  );
}

export default function Kontakt() {
  return (
    <section id="kontakt">
      <GeneralContainer>
        <div className="mx-auto max-w-4xl lg:max-w-none">
          <MainHeading>Kontakt</MainHeading>
          <div className="divide-y divide-gray-100 lg:mx-0 lg:max-w-none">
            <div className="grid grid-cols-1 gap-10 pb-16 pt-4 lg:grid-cols-3">
              <ContactCard
                title="Email"
                icon={<FontAwesomeIcon icon={faEnvelope} />}
                href="mailto:tattoostudiobyjs@gmail.com"
              >
                <div>
                  <dt className="sr-only">Email</dt>
                  <dd>
                    <p className="mb-2">
                      <span className="font-bold">Imate vprašanje?</span> Ali se
                      želite naročiti na termin?
                    </p>
                    <p className="font-bold">Pišite nam na:</p>
                    <span className="email text-brand font-semibold no-underline border-b pb-1 leading-8">
                      tattoostudiobyjs@gmail.com
                    </span>
                  </dd>
                </div>
              </ContactCard>
              <ContactCard
                title="Lokacija"
                icon={<FontAwesomeIcon icon={faMapMarkerAlt} />}
                href="https://www.google.com/maps/search/?api=1&query=Ulica+heroja+Šaranoviča+27,+2000+Maribor"
              >
                <div>
                  <dt className="sr-only">Lokacija</dt>
                  <dd>
                    <p className="mb-2">
                      <span className="font-bold">Tattoo studio by JS,</span>{" "}
                      tetoviranje, Jernej Sirc s.p.
                    </p>
                    <span className="font-semibold text-brand no-underline border-b pb-1 leading-8">
                      Ulica heroja Šaranoviča 27, 2000 Maribor
                    </span>
                  </dd>
                </div>
              </ContactCard>
              <ContactCard
                title="Odpiralni čas"
                icon={<FontAwesomeIcon icon={faClock} />}
              >
                <div>
                  <dt className="sr-only">Odpiralni čas</dt>
                  <dd>
                    <span className="font-semibold">Po dogovoru</span>
                  </dd>
                </div>
              </ContactCard>
            </div>
          </div>
        </div>
      </GeneralContainer>
    </section>
  );
}
