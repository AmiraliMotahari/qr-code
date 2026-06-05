import { QR_TYPES } from "./constants";

export type QRType = (typeof QR_TYPES)[number];
export type ErrorCorrection = "L" | "M" | "Q" | "H";
export type DotsStyle =
  | "square"
  | "rounded"
  | "dots"
  | "classy"
  | "classy-rounded"
  | "extra-rounded";
export type CornerStyle =
  | "square"
  | "dot"
  | "extra-rounded"
  | "rounded"
  | "dots"
  | "classy"
  | "classy-rounded";
export type ExportFormat = "png" | "jpeg" | "webp" | "svg";

export type QRFormState = {
  url: string;
  text: string;
  wifi: {
    ssid: string;
    password: string;
    security: "WPA" | "WEP" | "nopass";
    hidden: boolean;
  };
  email: {
    to: string;
    subject: string;
    body: string;
  };
  phone: string;
  sms: {
    phone: string;
    body: string;
  };
  vcard: {
    firstName: string;
    lastName: string;
    org: string;
    role: string;
    phone: string;
    email: string;
    website: string;
  };
};

export type StylingState = {
  size: number;
  margin: number;
  fg: string;
  bg: string;
  errorCorrection: ErrorCorrection;
  dotsStyle: DotsStyle;
  cornersSquareStyle: CornerStyle;
  cornersDotStyle: CornerStyle;
  transparent: boolean;
  logoUrl: string;
  useGradient: boolean;
  gradientFrom: string;
  gradientTo: string;
  gradientRotation: number;
};

export type ValidationWarning = {
  title: string;
  description: string;
};
