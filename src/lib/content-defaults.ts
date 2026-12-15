export function defaultOf(key: ContentKey): string {
  return FIELDS.find((f) => f.key === key)?.value ?? "";
}

export type Field = {
  key: string;
  group: string;
  label: string;
  value: string;
  multiline?: boolean;
};

export const GROUPS = [
  { id: "home-hero", label: "Home page: sliding banner" },
  { id: "home-story", label: "Home page: story section" },
  { id: "shows", label: "Shows page" },
  { id: "fan", label: "Fan experience page" },
  { id: "membership", label: "Membership page" },
  { id: "contact", label: "Contact page" },
  { id: "donate", label: "Donate page" },
  { id: "about", label: "About page headings" },
  { id: "navfoot", label: "Navbar and footer" },
  { id: "contactform", label: "Contact form" },
  { id: "reviews", label: "Reviews page" },
  { id: "home-gallery", label: "Home page: photo gallery" },
  { id: "gifts", label: "Gifts page" },
  { id: "community", label: "Join the community page" },
] as const;

export const FIELDS = [
  // ---------- Home: sliding banner ----------
  { group: "home-hero", key: "hero_1_title", label: "Slide 1 title", value: "Live music, told by the fans who were there." },
  { group: "home-hero", key: "hero_1_text", label: "Slide 1 text", multiline: true, value: "An independent fan space for the songs, the tours and the community around Bryan Adams." },
  { group: "home-hero", key: "hero_1_cta", label: "Slide 1 button", value: "See upcoming shows" },
  { group: "home-hero", key: "hero_2_title", label: "Slide 2 title", value: "Every tour date, in one place." },
  { group: "home-hero", key: "hero_2_text", label: "Slide 2 text", multiline: true, value: "Dates follow published tour announcements, with links to the official website for tickets." },
  { group: "home-hero", key: "hero_2_cta", label: "Slide 2 button", value: "View the schedule" },
  { group: "home-hero", key: "hero_3_title", label: "Slide 3 title", value: "A community built around the songs." },
  { group: "home-hero", key: "hero_3_text", label: "Slide 3 text", multiline: true, value: "Ask about membership, send an enquiry or just follow along with the fan community." },
  { group: "home-hero", key: "hero_3_cta", label: "Slide 3 button", value: "Join the community" },
  { group: "home-hero", key: "hero_about_label", label: "Second button (all slides)", value: "About Bryan" },
  { group: "home-hero", key: "hero_note", label: "Small note under the buttons", value: "Independent fan concept. Not the official website." },

  // ---------- Home: story section ----------
  { group: "home-story", key: "story_title", label: "Story heading", value: "Decades of songs, still filling arenas." },
  { group: "home-story", key: "story_p1", label: "Story paragraph 1", multiline: true, value: "Bryan Adams has spent decades writing rock anthems and ballads that people sing along to, and he is still touring the world with his latest album." },
  { group: "home-story", key: "story_p2", label: "Story paragraph 2", multiline: true, value: "This fan space brings together the biography, the albums and the tour dates in one place, made by fans for fans." },
  { group: "home-story", key: "story_link", label: "Story link text", value: "Read the full biography" },
  { group: "home-story", key: "fact_1_value", label: "Fact 1 big text", value: "Canadian" },
  { group: "home-story", key: "fact_1_label", label: "Fact 1 description", value: "Singer-songwriter and photographer" },
  { group: "home-story", key: "fact_2_value", label: "Fact 2 big text", value: "1984" },
  { group: "home-story", key: "fact_2_label", label: "Fact 2 description", value: "Reckless, the album that made him a global name" },
  { group: "home-story", key: "fact_3_value", label: "Fact 3 big text", value: "16th" },
  { group: "home-story", key: "fact_3_label", label: "Fact 3 description", value: "Studio album: Roll With The Punches" },

  // ---------- Shows ----------
  { group: "shows", key: "shows_title", label: "Page title (top of the page)", value: "Shows" },
  { group: "shows", key: "shows_intro", label: "Page intro (top of the page)", multiline: true, value: "Confirmed tour dates and venues, with links to the official website for tickets." },
  { group: "shows", key: "shows_heading", label: "List heading", value: "Upcoming shows" },
  { group: "shows", key: "shows_subtext", label: "Text under the list heading", multiline: true, value: "Dates follow published tour announcements. Buy tickets only through the official website." },
  { group: "shows", key: "shows_official_label", label: "Official website link text", value: "Official website" },
  { group: "shows", key: "shows_sold_out", label: "Sold out label", value: "Sold out" },
  { group: "shows", key: "shows_empty_title", label: "No shows: title", value: "No confirmed dates right now" },
  { group: "shows", key: "shows_empty_text", label: "No shows: text", multiline: true, value: "New dates will appear here as soon as they are announced." },

  // ---------- Fan experience ----------
  { group: "fan", key: "fan_title", label: "Page title (top of the page)", value: "The fan experience" },
  { group: "fan", key: "fan_intro", label: "Page intro (top of the page)", multiline: true, value: "Independent fan-community features, built by fans." },
  { group: "fan", key: "fan_heading", label: "Section heading", value: "The fan experience" },
  { group: "fan", key: "fan_note", label: "Note next to the heading", multiline: true, value: "Independent fan-community features. They are not endorsed by Bryan Adams unless a page says so." },
  { group: "fan", key: "fan_1_title", label: "Item 1 title", value: "Fan membership" },
  { group: "fan", key: "fan_1_text", label: "Item 1 text", multiline: true, value: "Join the independent fan community and be first to hear about new content on this site." },
  { group: "fan", key: "fan_2_title", label: "Item 2 title", value: "Meet and greet enquiries" },
  { group: "fan", key: "fan_2_text", label: "Item 2 text", multiline: true, value: "Tell us what you are hoping for. Any real meet and greet needs proper authorization, so we only pass on what can be confirmed." },
  { group: "fan", key: "fan_3_title", label: "Item 3 title", value: "Gifts" },
  { group: "fan", key: "fan_3_text", label: "Item 3 text", multiline: true, value: "Browse gift ideas for fans, with enquiries handled by the fan team." },
  { group: "fan", key: "fan_4_title", label: "Item 4 title", value: "Charity campaign" },
  { group: "fan", key: "fan_4_text", label: "Item 4 text", multiline: true, value: "Campaign details will be published here once they are verified and authorized." },

  // ---------- Membership ----------
  { group: "membership", key: "membership_title", label: "Page title", value: "Fan membership" },
  { group: "membership", key: "membership_intro", label: "Page intro", multiline: true, value: "Join the independent fan community. Pick the tier that suits you." },
  { group: "membership", key: "membership_note", label: "Note under the cards", multiline: true, value: "These tiers are sample placeholders. Real tiers and benefits will be set in the admin dashboard. Fan membership is independent and is not endorsed by Bryan Adams unless a page says so." },

  // ---------- Contact ----------
  { group: "contact", key: "contact_title", label: "Page title", value: "Contact" },
  { group: "contact", key: "contact_intro", label: "Page intro", multiline: true, value: "Reach the independent fan team. We are not Bryan Adams or his management." },
  { group: "contact", key: "contact_form_heading", label: "Form heading", value: "Send a message" },
  { group: "contact", key: "contact_platforms_heading", label: "Platforms heading", value: "Find the fan team" },
  { group: "contact", key: "contact_disclaimer", label: "Note under the platforms", multiline: true, value: "These are fan-community channels. They are not personal accounts of Bryan Adams." },
  { group: "contact", key: "contact_empty_title", label: "No options: title", value: "Contact options coming soon" },
  { group: "contact", key: "contact_empty_text", label: "No options: text", multiline: true, value: "The fan team will publish verified ways to get in touch here." },

  // ---------- Donate ----------
  { group: "donate", key: "donate_title", label: "Page title", value: "Donate" },
  { group: "donate", key: "donate_intro", label: "Page intro", multiline: true, value: "Support the fan community's charity campaign. Only verified details are shown." },
  { group: "donate", key: "donate_sample_warning", label: "Warning on sample methods", multiline: true, value: "Sample details for development. Do not send money to these." },
  { group: "donate", key: "donate_empty_title", label: "No methods: title", value: "Donation options coming soon" },
  { group: "donate", key: "donate_empty_text", label: "No methods: text", multiline: true, value: "Verified ways to donate will appear here once they are authorized." },

  // ---------- About headings ----------
  { group: "about", key: "about_title", label: "Page title", value: "About Bryan Adams" },
  { group: "about", key: "about_story_heading", label: "Biography heading", value: "The story so far" },
  { group: "about", key: "about_milestones_heading", label: "Milestones heading", value: "Career milestones" },
  { group: "about", key: "about_cta_title", label: "Bottom section heading", value: "See him live" },
  { group: "about", key: "about_cta_text", label: "Bottom section text", multiline: true, value: "Check the latest confirmed tour dates." },
  { group: "about", key: "about_cta_button", label: "Bottom section button", value: "View upcoming shows" },
    // ---------- Navbar and footer ----------
  { group: "navfoot", key: "brand_name", label: "Site name (navbar)", value: "Bryan Adams" },
  { group: "navfoot", key: "brand_tagline", label: "Small line under the site name", value: "Independent fan experience" },
  { group: "navfoot", key: "nav_home", label: "Menu: Home", value: "Home" },
  { group: "navfoot", key: "nav_about", label: "Menu: About", value: "About" },
  { group: "navfoot", key: "nav_shows", label: "Menu: Shows", value: "Shows" },
  { group: "navfoot", key: "nav_membership", label: "Menu: Membership", value: "Membership" },
  { group: "navfoot", key: "nav_fan", label: "Menu: Fan experience", value: "Fan experience" },
  { group: "navfoot", key: "nav_contact", label: "Menu: Contact", value: "Contact" },
  { group: "navfoot", key: "nav_donate", label: "Menu: Donate", value: "Donate" },
  { group: "navfoot", key: "nav_cta", label: "Menu button", value: "Join the community" },
  { group: "navfoot", key: "footer_name", label: "Footer site name", value: "Bryan Adams" },
  { group: "navfoot", key: "footer_text", label: "Footer disclaimer", multiline: true, value: "An independent fan concept. Not the official website, and not operated by or affiliated with Bryan Adams or his official representatives." },
  { group: "navfoot", key: "footer_explore", label: "Footer column title: Explore", value: "Explore" },
  { group: "navfoot", key: "footer_official", label: "Footer column title: Official", value: "Official" },
  { group: "navfoot", key: "footer_official_link", label: "Footer official link text", value: "bryanadams.com" },
  { group: "navfoot", key: "footer_copyright", label: "Footer copyright text (after the year)", value: "Independent Fan Concept." },

  // ---------- Contact form ----------
  { group: "contactform", key: "cf_name", label: "Name field label", value: "Full name" },
  { group: "contactform", key: "cf_email", label: "Email field label", value: "Email address" },
  { group: "contactform", key: "cf_message", label: "Message field label", value: "Message" },
  { group: "contactform", key: "cf_send", label: "Send button", value: "Send message" },
  { group: "contactform", key: "cf_sending", label: "Send button while sending", value: "Sending…" },
  { group: "contactform", key: "cf_thanks_title", label: "After sending: title", value: "Thank you" },
  { group: "contactform", key: "cf_thanks_text", label: "After sending: text", multiline: true, value: "Your message has been sent. The fan team will reply by email." },
  { group: "contactform", key: "cf_write_to", label: "Text before the email address", value: "Or write to" },

    // ---------- Reviews ----------
  { group: "reviews", key: "nav_reviews", label: "Menu: Reviews", value: "Reviews" },
  { group: "reviews", key: "reviews_title", label: "Page title", value: "Reviews" },
  { group: "reviews", key: "reviews_intro", label: "Page intro", multiline: true, value: "What fans say about the fan community. Reviews appear after they have been approved." },
  { group: "reviews", key: "reviews_list_heading", label: "List heading", value: "Approved reviews" },
  { group: "reviews", key: "reviews_empty_title", label: "No reviews: title", value: "No reviews yet" },
  { group: "reviews", key: "reviews_empty_text", label: "No reviews: text", multiline: true, value: "Be the first to share your thoughts." },
  { group: "reviews", key: "reviews_sample_label", label: "Label on sample reviews", value: "Sample review" },
  { group: "reviews", key: "reviews_form_heading", label: "Form heading", value: "Write a review" },
  { group: "reviews", key: "reviews_form_note", label: "Note above the form", multiline: true, value: "Your review will be checked before it appears on the site." },
  { group: "reviews", key: "rf_name", label: "Name field label", value: "Your name" },
  { group: "reviews", key: "rf_rating", label: "Rating label", value: "Rating" },
  { group: "reviews", key: "rf_message", label: "Review field label", value: "Your review" },
  { group: "reviews", key: "rf_send", label: "Submit button", value: "Submit review" },
  { group: "reviews", key: "rf_sending", label: "Submit button while sending", value: "Sending…" },
  { group: "reviews", key: "rf_thanks_title", label: "After submitting: title", value: "Thank you" },
  { group: "reviews", key: "rf_thanks_text", label: "After submitting: text", multiline: true, value: "Your review has been received and will appear once it is approved." },
  { group: "home-gallery", key: "gallery_heading", label: "Gallery heading", value: "Moments" },
  { group: "home-gallery", key: "gallery_text", label: "Gallery text", multiline: true, value: "Photographs from the stage and beyond." },
  { group: "membership", key: "membership_list_heading", label: "Tier list heading", value: "Membership tiers" },
  { group: "membership", key: "membership_cta", label: "Tier button (when payments are open)", value: "Pay now" },
  { group: "membership", key: "membership_ask_cta", label: "Tier button (when payments are closed)", value: "Ask about this tier" },
  { group: "membership", key: "pay_title", label: "Payment window: title", value: "Complete your payment" },
  { group: "membership", key: "pay_send_to", label: "Payment window: line above the account details", value: "Send your payment to this account" },
  { group: "membership", key: "pay_label_account", label: "Payment window: account name label", value: "Account name" },
  { group: "membership", key: "pay_label_bank", label: "Payment window: bank label", value: "Bank" },
  { group: "membership", key: "pay_label_number", label: "Payment window: account number label", value: "Account number" },
  { group: "membership", key: "pay_sample_warning", label: "Payment window: warning for sample details", multiline: true, value: "These are sample details. Do not send money to them." },
  { group: "membership", key: "pay_name", label: "Payment window: name field", value: "Your name" },
  { group: "membership", key: "pay_email", label: "Payment window: email field", value: "Your email" },
  { group: "membership", key: "pay_proof_label", label: "Payment window: proof upload label", value: "Upload your proof of payment (an image)" },
  { group: "membership", key: "pay_submit", label: "Payment window: submit button", value: "I have paid, send my proof" },
  { group: "membership", key: "pay_sending", label: "Payment window: submit button while sending", value: "Sending…" },
  { group: "membership", key: "pay_close", label: "Payment window: close button", value: "Close" },
  { group: "membership", key: "pay_done_title", label: "After sending: title", value: "Proof received" },
  { group: "membership", key: "pay_done_text", label: "After sending: text above the code", multiline: true, value: "We will check your payment and confirm it. Keep this reference code:" },
  { group: "membership", key: "pay_status_link", label: "After sending: status link text", value: "Check my payment status" },
  { group: "membership", key: "status_title", label: "Status page: title", value: "Payment status" },
  { group: "membership", key: "status_intro", label: "Status page: intro", multiline: true, value: "Enter your reference code and the email you used to see where your payment stands." },
  { group: "membership", key: "status_ref_label", label: "Status page: reference field", value: "Reference code" },
  { group: "membership", key: "status_email_label", label: "Status page: email field", value: "Email used when paying" },
  { group: "membership", key: "status_check", label: "Status page: button", value: "Check status" },
  { group: "membership", key: "status_pending", label: "Status page: waiting message", multiline: true, value: "Your payment is waiting to be checked. Please come back soon." },
  { group: "membership", key: "status_rejected", label: "Status page: rejected message", multiline: true, value: "We could not confirm this payment. Please contact the fan team." },
  { group: "membership", key: "status_notfound", label: "Status page: not found message", multiline: true, value: "No payment found with those details." },
  { group: "membership", key: "membership_sample_label", label: "Label on sample tiers", value: "Sample tier" },
  { group: "membership", key: "membership_empty_title", label: "No tiers: title", value: "Membership tiers coming soon" },
  { group: "membership", key: "membership_empty_text", label: "No tiers: text", multiline: true, value: "The fan team will publish membership options here." },

                      // GIFT
  { group: "gifts", key: "nav_gifts", label: "Menu: Gifts", value: "Gifts" },
  { group: "gifts", key: "gifts_title", label: "Page title", value: "Gifts" },
  { group: "gifts", key: "gifts_intro", label: "Page intro", multiline: true, value: "Gift ideas for fans. Send an enquiry and the fan team will reply." },
  { group: "gifts", key: "gifts_other", label: "Heading for gifts without a category", value: "More gifts" },
  { group: "gifts", key: "gifts_cta", label: "Gift button", value: "Enquire about this gift" },
  { group: "gifts", key: "gifts_sample_label", label: "Label on sample gifts", value: "Sample gift" },
  { group: "gifts", key: "gifts_empty_title", label: "No gifts: title", value: "Gifts coming soon" },
  { group: "gifts", key: "gifts_empty_text", label: "No gifts: text", multiline: true, value: "The fan team will publish gift ideas here." },
  { group: "shows", key: "shows_buy", label: "Buy tickets button", value: "Buy tickets" },
  { group: "fan", key: "fan_open", label: "Link text on each fan experience item", value: "Open this section" },

              // ..............

  { group: "community", key: "community_title", label: "Page title", value: "Join the fan community" },
  { group: "community", key: "community_intro", label: "Page intro", multiline: true, value: "Tell us your name and choose a word. Then message the fan team and send both, so we can add you to the community group." },
  { group: "community", key: "cm_name", label: "Name field label", value: "Your name" },
  { group: "community", key: "cm_word", label: "Word field label", value: "Your word" },
  { group: "community", key: "cm_hint", label: "Hint under the word field", multiline: true, value: "Choose any word you like, such as a nickname or a favourite place. Please do not use a real password, PIN or security answer." },
  { group: "community", key: "cm_submit", label: "Button", value: "Save and continue" },
  { group: "community", key: "cm_sending", label: "Button while saving", value: "Saving…" },
  { group: "community", key: "cm_done_title", label: "After saving: title", value: "You are almost in" },
  { group: "community", key: "cm_done_text", label: "After saving: text", multiline: true, value: "Now message the fan team on one of these and send your name and your word, so we can find you and add you to the group." },
  { group: "community", key: "cm_your_word", label: "After saving: label for their word", value: "Your word" },
  { group: "community", key: "cm_no_platforms", label: "No contact channels message", multiline: true, value: "The fan team will add contact channels here soon." },
  { group: "community", key: "cm_disclaimer", label: "Note at the bottom", multiline: true, value: "This is an independent fan community run by fans. It is not run by Bryan Adams." },

                        // TICKET
                        
  { group: "shows", key: "tk_title", label: "Ticket window: title", value: "Get your tickets" },
  { group: "shows", key: "tk_here", label: "Ticket window: buy-here option title", value: "Buy tickets here" },
  { group: "shows", key: "tk_here_note", label: "Ticket window: buy-here note", multiline: true, value: "Pay by bank transfer, then upload your proof of payment. We confirm it and contact you about your tickets." },
  { group: "shows", key: "tk_external", label: "Ticket window: trusted-seller option (text before the seller name)", value: "Get tickets from" },
  { group: "shows", key: "tk_external_default", label: "Ticket window: seller name when none is set", value: "a trusted seller" },
  { group: "shows", key: "tk_external_note", label: "Ticket window: trusted-seller note", multiline: true, value: "You will leave this site and buy from the seller's own website." },
  { group: "shows", key: "tk_qty", label: "Ticket window: number of tickets label", value: "Number of tickets" },
  { group: "shows", key: "tk_back", label: "Ticket window: back button", value: "Back to options" },
  { group: "shows", key: "ticket_thanks", label: "Thank-you message after you confirm a ticket payment", multiline: true, value: "Thank you! Your payment has been confirmed. The fan team will contact you about your tickets." },
  { group: "navfoot", key: "brand_show_name", label: "Show the site name text next to the logo (type yes or no)", value: "yes" },
] as const satisfies readonly Field[];

export type ContentKey = (typeof FIELDS)[number]["key"];