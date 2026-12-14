// Third-party proof: review-site ratings and platform certifications.
//
// Leave these empty until they are real and checkable. <ProofStrip /> renders
// nothing while both lists are empty, so the site never shows a rating or a
// badge we can't stand behind. Add an entry the day it's earned:
//
//   REVIEWS:        { platform: "Google", rating: 5.0, count: 12, url: "https://g.page/..." }
//   CERTIFICATIONS: { name: "Google Ads Search certified", url: "https://skillshop.credential.net/..." }
//
// Only list a rating once there are at least 5 reviews behind it.

export type Review = { platform: string; rating: number; count: number; url: string };
export type Certification = { name: string; url?: string };

export const REVIEWS: Review[] = [];

export const CERTIFICATIONS: Certification[] = [];
