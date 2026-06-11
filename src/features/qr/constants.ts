import { FileExtension } from "qr-code-styling";
import { QRFormState, StylingState } from "./types";

export const QR_TYPES = [
  "url",
  "text",
  "wifi",
  "email",
  "phone",
  "sms",
  "vcard",
] as const;

export const initialForms: QRFormState = {
  url: "https://example.com",
  text: "Hello from QR",
  wifi: {
    ssid: "",
    password: "",
    security: "WPA",
    hidden: false,
  },
  email: {
    to: "",
    subject: "",
    body: "",
  },
  phone: "",
  sms: {
    phone: "",
    body: "",
  },
  vcard: {
    firstName: "",
    lastName: "",
    org: "",
    role: "",
    phone: "",
    email: "",
    website: "",
  },
};
// TODO: Add more options
// export type Options = {
//     type?: DrawType;
//     shape?: ShapeType;
//     width?: number;
//     height?: number;
//     margin?: number;
//     data?: string;
//     image?: string;
//     nodeCanvas?: typeof nodeCanvas;
//     jsdom?: typeof JSDOM;
//     qrOptions?: {
//         typeNumber?: TypeNumber;
//         mode?: Mode;
//         errorCorrectionLevel?: ErrorCorrectionLevel;
//     };
//     imageOptions?: {
//         saveAsBlob?: boolean;
//         hideBackgroundDots?: boolean;
//         imageSize?: number;
//         crossOrigin?: string;
//         margin?: number;
//     };
//     dotsOptions?: {
//         type?: DotType;
//         color?: string;
//         gradient?: Gradient;
//         roundSize?: boolean;
//     };
//     cornersSquareOptions?: {
//         type?: CornerSquareType;
//         color?: string;
//         gradient?: Gradient;
//     };
//     cornersDotOptions?: {
//         type?: CornerDotType;
//         color?: string;
//         gradient?: Gradient;
//     };
//     backgroundOptions?: {
//         round?: number;
//         color?: string;
//         gradient?: Gradient;
//     };
// };

export const initialStyling: StylingState = {
  size: 320,
  margin: 2,
  fg: "#111827",
  bg: "#ffffff",
  errorCorrection: "H",
  dotsStyle: "square",
  cornersSquareStyle: "square",
  cornersDotStyle: "square",
  transparent: false,
  logoUrl: "",
  useGradient: false,
  gradientFrom: "#111827",
  gradientTo: "#2563eb",
  gradientRotation: 0.7853981633974483,
};

export const exportTypes: FileExtension[] = ["jpeg", "png", "svg", "webp"];
