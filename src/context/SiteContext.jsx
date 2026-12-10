"use client";

import { createContext, useContext } from "react";
import { siteDefaults } from "@/content/site";
import { whatsappUrl } from "@/lib/whatsappUrl";

// The site settings from the Admin, so any component can reach the contact details.
// Outside the provider (the Admin itself) the text in the code is used.
const SiteContext = createContext(siteDefaults);

export const SiteProvider = SiteContext.Provider;

export function useSiteContact() {
  return useContext(SiteContext).contact;
}

export function useWhatsAppUrl(message) {
  return whatsappUrl(useSiteContact().whatsappNumber, message);
}
