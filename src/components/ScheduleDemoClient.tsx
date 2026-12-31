"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";

const PRODUCT_OPTIONS = [
  "Enterprise Resource Planning (ERP)",
  "Customer Relationship Management (CRM)",
  "AI Auditor",
  "AI Content Detector",
  "Application Tracking System",
  "Company Invoicer",
  "SEO Auditor",
  "Lead Generation Software",
  "Laplace Mathematics Equation Solver",
  "Future Stocks Prediction",
  "Email Finder",
  "Phone Number Finder",
];

const SERVICE_OPTIONS = [
  "AI and Software Hub",
  "Data Analytics",
  "Advanced Website and Portal Systems",
  "Hybrid SEO Services (Traditional + AI)",
  "Marketing",
  "Creative Design Studio",
];

const TEAM_SIZE_OPTIONS = [
  { value: "1-10", label: "1–10 users" },
  { value: "11-50", label: "11–50 users" },
  { value: "51-100", label: "51–100 users" },
  { value: "100+", label: "100+ users" },
];

type FlagPattern =
  | { type: "h3"; c: [string, string, string] }
  | { type: "v3"; c: [string, string, string] }
  | { type: "h2"; c: [string, string] }
  | { type: "v2"; c: [string, string] }
  | { type: "cross"; bg: string; fg: string; fg2?: string }
  | { type: "diag"; bg: string; fg: string; fg2?: string }
  | { type: "circle"; bg: string; fg: string; left?: boolean }
  | { type: "canton"; bg: string; canton: string; accent: string }
  | { type: "stripes"; c1: string; c2: string; canton: string }
  | { type: "pk" }
  | { type: "gb" }
  | { type: "ae" }
  | { type: "sa" }
  | { type: "ca" }
  | { type: "au" }
  | { type: "ch" }
  | { type: "tr" }
  | { type: "br" }
  | { type: "za" };

interface CountryOption {
  id: string;
  name: string;
  dialCode: string;
  flag: FlagPattern;
}

const ALL_COUNTRIES: CountryOption[] = [
  { id: "AF", name: "Afghanistan", dialCode: "+93", flag: { type: "v3", c: ["#000000", "#BF0000", "#009900"] } },
  { id: "AL", name: "Albania", dialCode: "+355", flag: { type: "circle", bg: "#E41E20", fg: "#000000" } },
  { id: "DZ", name: "Algeria", dialCode: "+213", flag: { type: "v2", c: ["#006633", "#FFFFFF"] } },
  { id: "AD", name: "Andorra", dialCode: "+376", flag: { type: "v3", c: ["#10069F", "#FEDD00", "#D50032"] } },
  { id: "AO", name: "Angola", dialCode: "+244", flag: { type: "h2", c: ["#CC092F", "#000000"] } },
  { id: "AG", name: "Antigua and Barbuda", dialCode: "+1-268", flag: { type: "diag", bg: "#CE1126", fg: "#000000", fg2: "#FCD116" } },
  { id: "AR", name: "Argentina", dialCode: "+54", flag: { type: "h3", c: ["#74ACDF", "#FFFFFF", "#74ACDF"] } },
  { id: "AM", name: "Armenia", dialCode: "+374", flag: { type: "h3", c: ["#D90012", "#0033A0", "#F2A800"] } },
  { id: "AU", name: "Australia", dialCode: "+61", flag: { type: "au" } },
  { id: "AT", name: "Austria", dialCode: "+43", flag: { type: "h3", c: ["#ED2939", "#FFFFFF", "#ED2939"] } },
  { id: "AZ", name: "Azerbaijan", dialCode: "+994", flag: { type: "h3", c: ["#00B5E2", "#EF3340", "#509E2F"] } },
  { id: "BS", name: "Bahamas", dialCode: "+1-242", flag: { type: "h3", c: ["#00778B", "#FFC72C", "#00778B"] } },
  { id: "BH", name: "Bahrain", dialCode: "+973", flag: { type: "v2", c: ["#FFFFFF", "#CE1126"] } },
  { id: "BD", name: "Bangladesh", dialCode: "+880", flag: { type: "circle", bg: "#006A4E", fg: "#F42A41", left: true } },
  { id: "BB", name: "Barbados", dialCode: "+1-246", flag: { type: "v3", c: ["#00267F", "#FFC726", "#00267F"] } },
  { id: "BY", name: "Belarus", dialCode: "+375", flag: { type: "h2", c: ["#D22730", "#009739"] } },
  { id: "BE", name: "Belgium", dialCode: "+32", flag: { type: "v3", c: ["#000000", "#FDDA24", "#EF3340"] } },
  { id: "BZ", name: "Belize", dialCode: "+501", flag: { type: "h3", c: ["#CE1126", "#003F87", "#CE1126"] } },
  { id: "BJ", name: "Benin", dialCode: "+229", flag: { type: "v2", c: ["#008751", "#FCD116"] } },
  { id: "BT", name: "Bhutan", dialCode: "+975", flag: { type: "diag", bg: "#FF4E12", fg: "#FFD520" } },
  { id: "BO", name: "Bolivia", dialCode: "+591", flag: { type: "h3", c: ["#D52B1E", "#F9E300", "#007934"] } },
  { id: "BA", name: "Bosnia and Herzegovina", dialCode: "+387", flag: { type: "diag", bg: "#002395", fg: "#FECB00" } },
  { id: "BW", name: "Botswana", dialCode: "+267", flag: { type: "h3", c: ["#75AADB", "#000000", "#75AADB"] } },
  { id: "BR", name: "Brazil", dialCode: "+55", flag: { type: "br" } },
  { id: "BN", name: "Brunei", dialCode: "+673", flag: { type: "diag", bg: "#F7E017", fg: "#FFFFFF", fg2: "#000000" } },
  { id: "BG", name: "Bulgaria", dialCode: "+359", flag: { type: "h3", c: ["#FFFFFF", "#00966E", "#D62612"] } },
  { id: "BF", name: "Burkina Faso", dialCode: "+226", flag: { type: "h2", c: ["#EF2B2D", "#009E49"] } },
  { id: "BI", name: "Burundi", dialCode: "+257", flag: { type: "diag", bg: "#CE1126", fg: "#1EB53A", fg2: "#FFFFFF" } },
  { id: "CV", name: "Cabo Verde", dialCode: "+238", flag: { type: "h3", c: ["#003893", "#CF2027", "#003893"] } },
  { id: "KH", name: "Cambodia", dialCode: "+855", flag: { type: "h3", c: ["#032EA1", "#E00025", "#032EA1"] } },
  { id: "CM", name: "Cameroon", dialCode: "+237", flag: { type: "v3", c: ["#007A5E", "#CE1126", "#FCD116"] } },
  { id: "CA", name: "Canada", dialCode: "+1", flag: { type: "ca" } },
  { id: "CF", name: "Central African Republic", dialCode: "+236", flag: { type: "h3", c: ["#003082", "#289728", "#FFCE00"] } },
  { id: "TD", name: "Chad", dialCode: "+235", flag: { type: "v3", c: ["#002664", "#FECB00", "#C60C30"] } },
  { id: "CL", name: "Chile", dialCode: "+56", flag: { type: "canton", bg: "#D52B1E", canton: "#0039A6", accent: "#FFFFFF" } },
  { id: "CN", name: "China", dialCode: "+86", flag: { type: "canton", bg: "#EE1C25", canton: "#EE1C25", accent: "#FFFF00" } },
  { id: "CO", name: "Colombia", dialCode: "+57", flag: { type: "h3", c: ["#FCD116", "#003893", "#CE1126"] } },
  { id: "KM", name: "Comoros", dialCode: "+269", flag: { type: "h3", c: ["#FFC61E", "#FFFFFF", "#3A75C4"] } },
  { id: "CG", name: "Congo", dialCode: "+242", flag: { type: "diag", bg: "#009543", fg: "#FBDE4A", fg2: "#DC241F" } },
  { id: "CD", name: "Congo Democratic Republic", dialCode: "+243", flag: { type: "diag", bg: "#007FFF", fg: "#F7D618", fg2: "#CE1021" } },
  { id: "CR", name: "Costa Rica", dialCode: "+506", flag: { type: "h3", c: ["#002B7F", "#CE1126", "#002B7F"] } },
  { id: "CI", name: "Cote d Ivoire", dialCode: "+225", flag: { type: "v3", c: ["#F77F00", "#FFFFFF", "#009E60"] } },
  { id: "HR", name: "Croatia", dialCode: "+385", flag: { type: "h3", c: ["#FF0000", "#FFFFFF", "#171796"] } },
  { id: "CU", name: "Cuba", dialCode: "+53", flag: { type: "stripes", c1: "#002A8F", c2: "#FFFFFF", canton: "#CF142B" } },
  { id: "CY", name: "Cyprus", dialCode: "+357", flag: { type: "circle", bg: "#FFFFFF", fg: "#D57800" } },
  { id: "CZ", name: "Czechia", dialCode: "+420", flag: { type: "h2", c: ["#FFFFFF", "#D7141A"] } },
  { id: "DK", name: "Denmark", dialCode: "+45", flag: { type: "cross", bg: "#C8102E", fg: "#FFFFFF" } },
  { id: "DJ", name: "Djibouti", dialCode: "+253", flag: { type: "h2", c: ["#6AB2E7", "#12AD2B"] } },
  { id: "DM", name: "Dominica", dialCode: "+1-767", flag: { type: "cross", bg: "#006B3F", fg: "#FCD116", fg2: "#D41C30" } },
  { id: "DO", name: "Dominican Republic", dialCode: "+1-809", flag: { type: "cross", bg: "#002D62", fg: "#FFFFFF", fg2: "#CE1126" } },
  { id: "EC", name: "Ecuador", dialCode: "+593", flag: { type: "h3", c: ["#FFD100", "#0072CE", "#EF3340"] } },
  { id: "EG", name: "Egypt", dialCode: "+20", flag: { type: "h3", c: ["#CE1126", "#FFFFFF", "#000000"] } },
  { id: "SV", name: "El Salvador", dialCode: "+503", flag: { type: "h3", c: ["#0F47AF", "#FFFFFF", "#0F47AF"] } },
  { id: "GQ", name: "Equatorial Guinea", dialCode: "+240", flag: { type: "h3", c: ["#3E9A00", "#FFFFFF", "#E32118"] } },
  { id: "ER", name: "Eritrea", dialCode: "+291", flag: { type: "diag", bg: "#EA0437", fg: "#12AD2B", fg2: "#4189DD" } },
  { id: "EE", name: "Estonia", dialCode: "+372", flag: { type: "h3", c: ["#0072CE", "#000000", "#FFFFFF"] } },
  { id: "SZ", name: "Eswatini", dialCode: "+268", flag: { type: "h3", c: ["#3E5EB9", "#B10C0C", "#3E5EB9"] } },
  { id: "ET", name: "Ethiopia", dialCode: "+251", flag: { type: "h3", c: ["#078930", "#FCDD09", "#DA121A"] } },
  { id: "FJ", name: "Fiji", dialCode: "+679", flag: { type: "canton", bg: "#68BFE5", canton: "#012169", accent: "#C8102E" } },
  { id: "FI", name: "Finland", dialCode: "+358", flag: { type: "cross", bg: "#FFFFFF", fg: "#003580" } },
  { id: "FR", name: "France", dialCode: "+33", flag: { type: "v3", c: ["#002395", "#FFFFFF", "#ED2939"] } },
  { id: "GA", name: "Gabon", dialCode: "+241", flag: { type: "h3", c: ["#009E60", "#FCD116", "#3A75C4"] } },
  { id: "GM", name: "Gambia", dialCode: "+220", flag: { type: "h3", c: ["#CE1126", "#0C1C8C", "#3A7728"] } },
  { id: "GE", name: "Georgia", dialCode: "+995", flag: { type: "cross", bg: "#FFFFFF", fg: "#FF0000" } },
  { id: "DE", name: "Germany", dialCode: "+49", flag: { type: "h3", c: ["#000000", "#DD0000", "#FFCE00"] } },
  { id: "GH", name: "Ghana", dialCode: "+233", flag: { type: "h3", c: ["#CE1126", "#FCD116", "#006B3F"] } },
  { id: "GR", name: "Greece", dialCode: "+30", flag: { type: "stripes", c1: "#0D5EAF", c2: "#FFFFFF", canton: "#0D5EAF" } },
  { id: "GD", name: "Grenada", dialCode: "+1-473", flag: { type: "diag", bg: "#CE1126", fg: "#FCD116", fg2: "#007A5E" } },
  { id: "GT", name: "Guatemala", dialCode: "+502", flag: { type: "v3", c: ["#4997D0", "#FFFFFF", "#4997D0"] } },
  { id: "GN", name: "Guinea", dialCode: "+224", flag: { type: "v3", c: ["#CE1126", "#FCD116", "#009460"] } },
  { id: "GW", name: "Guinea-Bissau", dialCode: "+245", flag: { type: "v2", c: ["#CE1126", "#FCD116"] } },
  { id: "GY", name: "Guyana", dialCode: "+592", flag: { type: "diag", bg: "#009E49", fg: "#FCD116", fg2: "#CE1126" } },
  { id: "HT", name: "Haiti", dialCode: "+509", flag: { type: "h2", c: ["#00209F", "#D21034"] } },
  { id: "HN", name: "Honduras", dialCode: "+504", flag: { type: "h3", c: ["#0073CF", "#FFFFFF", "#0073CF"] } },
  { id: "HU", name: "Hungary", dialCode: "+36", flag: { type: "h3", c: ["#CE2939", "#FFFFFF", "#477050"] } },
  { id: "IS", name: "Iceland", dialCode: "+354", flag: { type: "cross", bg: "#02529C", fg: "#FFFFFF", fg2: "#DC1E35" } },
  { id: "IN", name: "India", dialCode: "+91", flag: { type: "h3", c: ["#FF9933", "#FFFFFF", "#138808"] } },
  { id: "ID", name: "Indonesia", dialCode: "+62", flag: { type: "h2", c: ["#FF0000", "#FFFFFF"] } },
  { id: "IR", name: "Iran", dialCode: "+98", flag: { type: "h3", c: ["#239F40", "#FFFFFF", "#DA0000"] } },
  { id: "IQ", name: "Iraq", dialCode: "+964", flag: { type: "h3", c: ["#CE1126", "#FFFFFF", "#000000"] } },
  { id: "IE", name: "Ireland", dialCode: "+353", flag: { type: "v3", c: ["#169B62", "#FFFFFF", "#FF883E"] } },
  { id: "IL", name: "Israel", dialCode: "+972", flag: { type: "h3", c: ["#0038B8", "#FFFFFF", "#0038B8"] } },
  { id: "IT", name: "Italy", dialCode: "+39", flag: { type: "v3", c: ["#009246", "#FFFFFF", "#CE2B37"] } },
  { id: "JM", name: "Jamaica", dialCode: "+1-876", flag: { type: "diag", bg: "#009B3A", fg: "#FED100", fg2: "#000000" } },
  { id: "JP", name: "Japan", dialCode: "+81", flag: { type: "circle", bg: "#FFFFFF", fg: "#BC002D" } },
  { id: "JO", name: "Jordan", dialCode: "+962", flag: { type: "h3", c: ["#000000", "#FFFFFF", "#007A3D"] } },
  { id: "KZ", name: "Kazakhstan", dialCode: "+7", flag: { type: "circle", bg: "#00AFCA", fg: "#FEC50C" } },
  { id: "KE", name: "Kenya", dialCode: "+254", flag: { type: "h3", c: ["#000000", "#BB0000", "#006600"] } },
  { id: "KI", name: "Kiribati", dialCode: "+686", flag: { type: "h2", c: ["#CE1126", "#003F87"] } },
  { id: "KP", name: "Korea North", dialCode: "+850", flag: { type: "h3", c: ["#024FA2", "#ED1C27", "#024FA2"] } },
  { id: "KR", name: "Korea South", dialCode: "+82", flag: { type: "circle", bg: "#FFFFFF", fg: "#CD2E3A" } },
  { id: "KW", name: "Kuwait", dialCode: "+965", flag: { type: "h3", c: ["#007A3D", "#FFFFFF", "#CE1126"] } },
  { id: "KG", name: "Kyrgyzstan", dialCode: "+996", flag: { type: "circle", bg: "#E8112D", fg: "#FFEF00" } },
  { id: "LA", name: "Laos", dialCode: "+856", flag: { type: "h3", c: ["#CE1126", "#002868", "#CE1126"] } },
  { id: "LV", name: "Latvia", dialCode: "+371", flag: { type: "h3", c: ["#9E3039", "#FFFFFF", "#9E3039"] } },
  { id: "LB", name: "Lebanon", dialCode: "+961", flag: { type: "h3", c: ["#ED1C24", "#FFFFFF", "#ED1C24"] } },
  { id: "LS", name: "Lesotho", dialCode: "+266", flag: { type: "h3", c: ["#00209F", "#FFFFFF", "#009543"] } },
  { id: "LR", name: "Liberia", dialCode: "+231", flag: { type: "stripes", c1: "#BF0A30", c2: "#FFFFFF", canton: "#002868" } },
  { id: "LY", name: "Libya", dialCode: "+218", flag: { type: "h3", c: ["#E70013", "#000000", "#239E46"] } },
  { id: "LI", name: "Liechtenstein", dialCode: "+423", flag: { type: "h2", c: ["#002B7F", "#CE1126"] } },
  { id: "LT", name: "Lithuania", dialCode: "+370", flag: { type: "h3", c: ["#FDB913", "#006A44", "#C1272D"] } },
  { id: "LU", name: "Luxembourg", dialCode: "+352", flag: { type: "h3", c: ["#EA141D", "#FFFFFF", "#51ADDA"] } },
  { id: "MG", name: "Madagascar", dialCode: "+261", flag: { type: "v2", c: ["#FFFFFF", "#FC3D32"] } },
  { id: "MW", name: "Malawi", dialCode: "+265", flag: { type: "h3", c: ["#000000", "#CE1126", "#339E35"] } },
  { id: "MY", name: "Malaysia", dialCode: "+60", flag: { type: "stripes", c1: "#CC0001", c2: "#FFFFFF", canton: "#010066" } },
  { id: "MV", name: "Maldives", dialCode: "+960", flag: { type: "circle", bg: "#D21034", fg: "#007E3A" } },
  { id: "ML", name: "Mali", dialCode: "+223", flag: { type: "v3", c: ["#14B53A", "#FCD116", "#CE1126"] } },
  { id: "MT", name: "Malta", dialCode: "+356", flag: { type: "v2", c: ["#FFFFFF", "#CF142B"] } },
  { id: "MH", name: "Marshall Islands", dialCode: "+692", flag: { type: "diag", bg: "#003893", fg: "#DD7500", fg2: "#FFFFFF" } },
  { id: "MR", name: "Mauritania", dialCode: "+222", flag: { type: "h3", c: ["#D01C1F", "#00A95C", "#D01C1F"] } },
  { id: "MU", name: "Mauritius", dialCode: "+230", flag: { type: "h3", c: ["#EA2839", "#1A206D", "#00A551"] } },
  { id: "MX", name: "Mexico", dialCode: "+52", flag: { type: "v3", c: ["#006847", "#FFFFFF", "#CE1126"] } },
  { id: "FM", name: "Micronesia", dialCode: "+691", flag: { type: "circle", bg: "#75B2DD", fg: "#FFFFFF" } },
  { id: "MD", name: "Moldova", dialCode: "+373", flag: { type: "v3", c: ["#003DA5", "#FFD100", "#CC092F"] } },
  { id: "MC", name: "Monaco", dialCode: "+377", flag: { type: "h2", c: ["#CE1126", "#FFFFFF"] } },
  { id: "MN", name: "Mongolia", dialCode: "+976", flag: { type: "v3", c: ["#DA2032", "#0066B3", "#DA2032"] } },
  { id: "ME", name: "Montenegro", dialCode: "+382", flag: { type: "circle", bg: "#C40308", fg: "#D4AF37" } },
  { id: "MA", name: "Morocco", dialCode: "+212", flag: { type: "circle", bg: "#C1272D", fg: "#006233" } },
  { id: "MZ", name: "Mozambique", dialCode: "+258", flag: { type: "h3", c: ["#007168", "#000000", "#FCE100"] } },
  { id: "MM", name: "Myanmar", dialCode: "+95", flag: { type: "h3", c: ["#FECB00", "#34B233", "#EA2839"] } },
  { id: "NA", name: "Namibia", dialCode: "+264", flag: { type: "diag", bg: "#003580", fg: "#D21034", fg2: "#009543" } },
  { id: "NR", name: "Nauru", dialCode: "+674", flag: { type: "h3", c: ["#002B7F", "#FFC61E", "#002B7F"] } },
  { id: "NP", name: "Nepal", dialCode: "+977", flag: { type: "circle", bg: "#DC143C", fg: "#003893" } },
  { id: "NL", name: "Netherlands", dialCode: "+31", flag: { type: "h3", c: ["#AE1C28", "#FFFFFF", "#21468B"] } },
  { id: "NZ", name: "New Zealand", dialCode: "+64", flag: { type: "canton", bg: "#00247D", canton: "#012169", accent: "#CC142B" } },
  { id: "NI", name: "Nicaragua", dialCode: "+505", flag: { type: "h3", c: ["#0067C6", "#FFFFFF", "#0067C6"] } },
  { id: "NE", name: "Niger", dialCode: "+227", flag: { type: "h3", c: ["#E05206", "#FFFFFF", "#0DB02B"] } },
  { id: "NG", name: "Nigeria", dialCode: "+234", flag: { type: "v3", c: ["#008751", "#FFFFFF", "#008751"] } },
  { id: "MK", name: "North Macedonia", dialCode: "+389", flag: { type: "circle", bg: "#D20000", fg: "#FFE600" } },
  { id: "NO", name: "Norway", dialCode: "+47", flag: { type: "cross", bg: "#BA0C2F", fg: "#FFFFFF", fg2: "#00205B" } },
  { id: "OM", name: "Oman", dialCode: "+968", flag: { type: "h3", c: ["#FFFFFF", "#DB161B", "#008000"] } },
  { id: "PK", name: "Pakistan", dialCode: "+92", flag: { type: "pk" } },
  { id: "PW", name: "Palau", dialCode: "+680", flag: { type: "circle", bg: "#0085CA", fg: "#FFD100", left: true } },
  { id: "PS", name: "Palestine", dialCode: "+970", flag: { type: "h3", c: ["#000000", "#FFFFFF", "#009736"] } },
  { id: "PA", name: "Panama", dialCode: "+507", flag: { type: "canton", bg: "#FFFFFF", canton: "#005293", accent: "#D21034" } },
  { id: "PG", name: "Papua New Guinea", dialCode: "+675", flag: { type: "diag", bg: "#CE1126", fg: "#000000", fg2: "#FCD116" } },
  { id: "PY", name: "Paraguay", dialCode: "+595", flag: { type: "h3", c: ["#D52B1E", "#FFFFFF", "#0038A8"] } },
  { id: "PE", name: "Peru", dialCode: "+51", flag: { type: "v3", c: ["#D91023", "#FFFFFF", "#D91023"] } },
  { id: "PH", name: "Philippines", dialCode: "+63", flag: { type: "h2", c: ["#0038A8", "#CE1126"] } },
  { id: "PL", name: "Poland", dialCode: "+48", flag: { type: "h2", c: ["#FFFFFF", "#DC143C"] } },
  { id: "PT", name: "Portugal", dialCode: "+351", flag: { type: "v2", c: ["#006600", "#FF0000"] } },
  { id: "QA", name: "Qatar", dialCode: "+974", flag: { type: "v2", c: ["#FFFFFF", "#8A1538"] } },
  { id: "RO", name: "Romania", dialCode: "+40", flag: { type: "v3", c: ["#002B7F", "#FCD116", "#CE1126"] } },
  { id: "RU", name: "Russia", dialCode: "+7", flag: { type: "h3", c: ["#FFFFFF", "#0039A6", "#D52B1E"] } },
  { id: "RW", name: "Rwanda", dialCode: "+250", flag: { type: "h3", c: ["#00A1DE", "#FAD201", "#20603D"] } },
  { id: "KN", name: "Saint Kitts and Nevis", dialCode: "+1-869", flag: { type: "diag", bg: "#009E49", fg: "#000000", fg2: "#CE1126" } },
  { id: "LC", name: "Saint Lucia", dialCode: "+1-758", flag: { type: "circle", bg: "#66CCFF", fg: "#FCD116" } },
  { id: "VC", name: "Saint Vincent", dialCode: "+1-784", flag: { type: "v3", c: ["#0072C6", "#FCD116", "#009E60"] } },
  { id: "WS", name: "Samoa", dialCode: "+685", flag: { type: "canton", bg: "#CE1126", canton: "#002B7F", accent: "#FFFFFF" } },
  { id: "SM", name: "San Marino", dialCode: "+378", flag: { type: "h2", c: ["#FFFFFF", "#5EB6E4"] } },
  { id: "ST", name: "Sao Tome and Principe", dialCode: "+239", flag: { type: "h3", c: ["#12AD2B", "#FFCE00", "#12AD2B"] } },
  { id: "SA", name: "Saudi Arabia", dialCode: "+966", flag: { type: "sa" } },
  { id: "SN", name: "Senegal", dialCode: "+221", flag: { type: "v3", c: ["#00853F", "#FDEF42", "#E31B23"] } },
  { id: "RS", name: "Serbia", dialCode: "+381", flag: { type: "h3", c: ["#C6363C", "#0C4076", "#FFFFFF"] } },
  { id: "SC", name: "Seychelles", dialCode: "+248", flag: { type: "diag", bg: "#003F87", fg: "#FCD856", fg2: "#D62828" } },
  { id: "SL", name: "Sierra Leone", dialCode: "+232", flag: { type: "h3", c: ["#1EB53A", "#FFFFFF", "#0072C6"] } },
  { id: "SG", name: "Singapore", dialCode: "+65", flag: { type: "h2", c: ["#EF3340", "#FFFFFF"] } },
  { id: "SK", name: "Slovakia", dialCode: "+421", flag: { type: "h3", c: ["#FFFFFF", "#0B4EA2", "#EE1C25"] } },
  { id: "SI", name: "Slovenia", dialCode: "+386", flag: { type: "h3", c: ["#FFFFFF", "#005CE6", "#ED1C24"] } },
  { id: "SB", name: "Solomon Islands", dialCode: "+677", flag: { type: "diag", bg: "#0051BA", fg: "#FCD116", fg2: "#215B33" } },
  { id: "SO", name: "Somalia", dialCode: "+252", flag: { type: "circle", bg: "#4189DD", fg: "#FFFFFF" } },
  { id: "ZA", name: "South Africa", dialCode: "+27", flag: { type: "za" } },
  { id: "SS", name: "South Sudan", dialCode: "+211", flag: { type: "h3", c: ["#000000", "#DA121A", "#078930"] } },
  { id: "ES", name: "Spain", dialCode: "+34", flag: { type: "h3", c: ["#AA151B", "#F1BF00", "#AA151B"] } },
  { id: "LK", name: "Sri Lanka", dialCode: "+94", flag: { type: "v2", c: ["#00534E", "#8D153A"] } },
  { id: "SD", name: "Sudan", dialCode: "+249", flag: { type: "h3", c: ["#D21034", "#FFFFFF", "#000000"] } },
  { id: "SR", name: "Suriname", dialCode: "+597", flag: { type: "h3", c: ["#377E3F", "#B40A2D", "#377E3F"] } },
  { id: "SE", name: "Sweden", dialCode: "+46", flag: { type: "cross", bg: "#006AA7", fg: "#FECC02" } },
  { id: "CH", name: "Switzerland", dialCode: "+41", flag: { type: "ch" } },
  { id: "SY", name: "Syria", dialCode: "+963", flag: { type: "h3", c: ["#CE1126", "#FFFFFF", "#000000"] } },
  { id: "TW", name: "Taiwan", dialCode: "+886", flag: { type: "canton", bg: "#FE0000", canton: "#000095", accent: "#FFFFFF" } },
  { id: "TJ", name: "Tajikistan", dialCode: "+992", flag: { type: "h3", c: ["#CC0000", "#FFFFFF", "#006600"] } },
  { id: "TZ", name: "Tanzania", dialCode: "+255", flag: { type: "diag", bg: "#1EB53A", fg: "#000000", fg2: "#00A3DD" } },
  { id: "TH", name: "Thailand", dialCode: "+66", flag: { type: "h3", c: ["#A51931", "#2D2A4A", "#A51931"] } },
  { id: "TL", name: "Timor-Leste", dialCode: "+670", flag: { type: "diag", bg: "#DC241F", fg: "#000000", fg2: "#FFC726" } },
  { id: "TG", name: "Togo", dialCode: "+228", flag: { type: "stripes", c1: "#006A4E", c2: "#FFCE00", canton: "#D21034" } },
  { id: "TO", name: "Tonga", dialCode: "+676", flag: { type: "canton", bg: "#C10000", canton: "#FFFFFF", accent: "#C10000" } },
  { id: "TT", name: "Trinidad and Tobago", dialCode: "+1-868", flag: { type: "diag", bg: "#CE1126", fg: "#000000", fg2: "#FFFFFF" } },
  { id: "TN", name: "Tunisia", dialCode: "+216", flag: { type: "circle", bg: "#E70013", fg: "#FFFFFF" } },
  { id: "TR", name: "Turkey", dialCode: "+90", flag: { type: "tr" } },
  { id: "TM", name: "Turkmenistan", dialCode: "+993", flag: { type: "v2", c: ["#D22630", "#00843D"] } },
  { id: "TV", name: "Tuvalu", dialCode: "+688", flag: { type: "canton", bg: "#009CDE", canton: "#012169", accent: "#C8102E" } },
  { id: "UG", name: "Uganda", dialCode: "+256", flag: { type: "h3", c: ["#000000", "#FCDC04", "#D90000"] } },
  { id: "UA", name: "Ukraine", dialCode: "+380", flag: { type: "h2", c: ["#0057B7", "#FFD700"] } },
  { id: "AE", name: "United Arab Emirates", dialCode: "+971", flag: { type: "ae" } },
  { id: "GB", name: "United Kingdom", dialCode: "+44", flag: { type: "gb" } },
  { id: "US", name: "United States", dialCode: "+1", flag: { type: "stripes", c1: "#B22234", c2: "#FFFFFF", canton: "#3C3B6E" } },
  { id: "UY", name: "Uruguay", dialCode: "+598", flag: { type: "stripes", c1: "#0038A8", c2: "#FFFFFF", canton: "#FFFFFF" } },
  { id: "UZ", name: "Uzbekistan", dialCode: "+998", flag: { type: "h3", c: ["#0099B5", "#FFFFFF", "#1EB53A"] } },
  { id: "VU", name: "Vanuatu", dialCode: "+678", flag: { type: "h2", c: ["#D21034", "#009543"] } },
  { id: "VA", name: "Vatican City", dialCode: "+379", flag: { type: "v2", c: ["#FFE000", "#FFFFFF"] } },
  { id: "VE", name: "Venezuela", dialCode: "+58", flag: { type: "h3", c: ["#FCE300", "#003DA5", "#EF3340"] } },
  { id: "VN", name: "Vietnam", dialCode: "+84", flag: { type: "circle", bg: "#DA251D", fg: "#FFFF00" } },
  { id: "YE", name: "Yemen", dialCode: "+967", flag: { type: "h3", c: ["#CE1126", "#FFFFFF", "#000000"] } },
  { id: "ZM", name: "Zambia", dialCode: "+260", flag: { type: "v2", c: ["#198A00", "#DE2010"] } },
  { id: "ZW", name: "Zimbabwe", dialCode: "+263", flag: { type: "h3", c: ["#006400", "#FFD200", "#D40000"] } },
];

function CountryFlagSvg({ country }: { country: CountryOption }) {
  const f = country.flag;

  return (
    <svg
      aria-hidden="true"
      width="22"
      height="16"
      viewBox="0 0 24 16"
      fill="none"
      className="shrink-0 rounded-[2px] border border-[#F0D4BB]"
    >
      {f.type === "pk" && (
        <>
          <rect width="24" height="16" fill="#01411C" />
          <rect width="6" height="16" fill="#FFFFFF" />
          <circle cx="15.2" cy="8" r="4.2" fill="#FFFFFF" />
          <circle cx="16.4" cy="7.1" r="3.4" fill="#01411C" />
          <polygon
            points="17.8,5.4 18.2,6.6 19.5,6.6 18.5,7.3 18.8,8.5 17.8,7.8 16.8,8.5 17.1,7.3 16.1,6.6 17.4,6.6"
            fill="#FFFFFF"
          />
        </>
      )}

      {f.type === "gb" && (
        <>
          <rect width="24" height="16" fill="#012169" />
          <path d="M0 0L24 16M24 0L0 16" stroke="#FFFFFF" strokeWidth="3" />
          <path d="M0 0L24 16M24 0L0 16" stroke="#C8102E" strokeWidth="1.5" />
          <path d="M12 0V16M0 8H24" stroke="#FFFFFF" strokeWidth="5" />
          <path d="M12 0V16M0 8H24" stroke="#C8102E" strokeWidth="3" />
        </>
      )}

      {f.type === "ae" && (
        <>
          <rect x="6" y="0" width="18" height="5.33" fill="#00732F" />
          <rect x="6" y="5.33" width="18" height="5.34" fill="#FFFFFF" />
          <rect x="6" y="10.67" width="18" height="5.33" fill="#000000" />
          <rect x="0" y="0" width="6" height="16" fill="#FF0000" />
        </>
      )}

      {f.type === "sa" && (
        <>
          <rect width="24" height="16" fill="#006C35" />
          <path
            d="M6 6.5H18M7.5 8.5H16.5"
            stroke="#FFFFFF"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
          <path
            d="M7 11.5H17"
            stroke="#FFFFFF"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </>
      )}

      {f.type === "ca" && (
        <>
          <rect width="24" height="16" fill="#FFFFFF" />
          <rect x="0" width="6" height="16" fill="#D80621" />
          <rect x="18" width="6" height="16" fill="#D80621" />
          <path
            d="M12 3.5L13.2 6.5L15.5 6L14 8.5L15 9.8H12.6V12.5H11.4V9.8H9L10 8.5L8.5 6L10.8 6.5L12 3.5Z"
            fill="#D80621"
          />
        </>
      )}

      {f.type === "au" && (
        <>
          <rect width="24" height="16" fill="#00008B" />
          <rect width="11" height="8" fill="#012169" />
          <path d="M5.5 0V8M0 4H11" stroke="#FFFFFF" strokeWidth="2.2" />
          <path d="M5.5 0V8M0 4H11" stroke="#C8102E" strokeWidth="1.2" />
          <circle cx="5.5" cy="12" r="1.4" fill="#FFFFFF" />
          <circle cx="17.5" cy="4" r="1" fill="#FFFFFF" />
          <circle cx="20.5" cy="7.5" r="1" fill="#FFFFFF" />
          <circle cx="15" cy="8.5" r="1" fill="#FFFFFF" />
          <circle cx="18" cy="12" r="1" fill="#FFFFFF" />
        </>
      )}

      {f.type === "ch" && (
        <>
          <rect width="24" height="16" fill="#DA291C" />
          <rect x="10.5" y="3.5" width="3" height="9" fill="#FFFFFF" />
          <rect x="7.5" y="6.5" width="9" height="3" fill="#FFFFFF" />
        </>
      )}

      {f.type === "tr" && (
        <>
          <rect width="24" height="16" fill="#E30A17" />
          <circle cx="10.5" cy="8" r="4" fill="#FFFFFF" />
          <circle cx="11.6" cy="8" r="3.2" fill="#E30A17" />
          <polygon
            points="14.5,6.6 15,7.7 16.2,7.7 15.2,8.4 15.6,9.5 14.5,8.8 13.5,9.5 13.9,8.4 12.9,7.7 14.1,7.7"
            fill="#FFFFFF"
          />
        </>
      )}

      {f.type === "br" && (
        <>
          <rect width="24" height="16" fill="#009739" />
          <polygon points="12,2 21,8 12,14 3,8" fill="#FEDD00" />
          <circle cx="12" cy="8" r="3.2" fill="#012169" />
        </>
      )}

      {f.type === "za" && (
        <>
          <rect y="0" width="24" height="8" fill="#E03C31" />
          <rect y="8" width="24" height="8" fill="#001489" />
          <path d="M0 0L11 8L0 16" fill="#000000" />
          <path
            d="M0 2L9 8L0 14M9 8H24"
            stroke="#007749"
            strokeWidth="3.2"
          />
        </>
      )}

      {f.type === "h3" && (
        <>
          <rect y="0" width="24" height="5.33" fill={f.c[0]} />
          <rect y="5.33" width="24" height="5.34" fill={f.c[1]} />
          <rect y="10.67" width="24" height="5.33" fill={f.c[2]} />
        </>
      )}

      {f.type === "v3" && (
        <>
          <rect x="0" width="8" height="16" fill={f.c[0]} />
          <rect x="8" width="8" height="16" fill={f.c[1]} />
          <rect x="16" width="8" height="16" fill={f.c[2]} />
        </>
      )}

      {f.type === "h2" && (
        <>
          <rect y="0" width="24" height="8" fill={f.c[0]} />
          <rect y="8" width="24" height="8" fill={f.c[1]} />
        </>
      )}

      {f.type === "v2" && (
        <>
          <rect x="0" width="12" height="16" fill={f.c[0]} />
          <rect x="12" width="12" height="16" fill={f.c[1]} />
        </>
      )}

      {f.type === "cross" && (
        <>
          <rect width="24" height="16" fill={f.bg} />
          <rect x="7" width="3.6" height="16" fill={f.fg} />
          <rect y="6.2" width="24" height="3.6" fill={f.fg} />
          {f.fg2 && (
            <>
              <rect x="7.9" width="1.8" height="16" fill={f.fg2} />
              <rect y="7.1" width="24" height="1.8" fill={f.fg2} />
            </>
          )}
        </>
      )}

      {f.type === "diag" && (
        <>
          <rect width="24" height="16" fill={f.bg} />
          <polygon points="0,16 24,0 24,16" fill={f.fg} />
          {f.fg2 && (
            <path d="M0 16L24 0" stroke={f.fg2} strokeWidth="3.2" />
          )}
        </>
      )}

      {f.type === "circle" && (
        <>
          <rect width="24" height="16" fill={f.bg} />
          <circle cx={f.left ? 10.2 : 12} cy="8" r="4" fill={f.fg} />
        </>
      )}

      {f.type === "canton" && (
        <>
          <rect width="24" height="16" fill={f.bg} />
          <rect width="11" height="8.5" fill={f.canton} />
          <circle cx="5.5" cy="4.25" r="2.1" fill={f.accent} />
        </>
      )}

      {f.type === "stripes" && (
        <>
          <rect width="24" height="16" fill={f.c2} />
          <rect y="0" width="24" height="2.3" fill={f.c1} />
          <rect y="4.6" width="24" height="2.3" fill={f.c1} />
          <rect y="9.2" width="24" height="2.3" fill={f.c1} />
          <rect y="13.7" width="24" height="2.3" fill={f.c1} />
          <rect width="11" height="9.2" fill={f.canton} />
        </>
      )}
    </svg>
  );
}

const TIME_SLOTS = Array.from({ length: 48 }, (_, index) => {
  const hour24 = Math.floor(index / 2);
  const minutes = index % 2 === 0 ? "00" : "30";
  const period = hour24 >= 12 ? "PM" : "AM";
  const hour12 = hour24 % 12 === 0 ? 12 : hour24 % 12;
  return `${hour12}:${minutes} ${period} PKT`;
});

const MONTH_NAMES = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

const WEEKDAYS = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];

const WALKTHROUGH_POINTS = [
  {
    step: "01",
    title: "Workflow Discovery",
    description:
      "We map your current operations, team size, and bottlenecks before showing a single screen.",
  },
  {
    step: "02",
    title: "Live Product Walkthrough",
    description:
      "A tailored 30-minute session inside the exact modules you need—no generic slide decks.",
  },
  {
    step: "03",
    title: "Architecture & Pricing Roadmap",
    description:
      "Clear breakdown of dedicated hosting, user tiers, timeline, and custom implementation scope.",
  },
];

export default function ScheduleDemoClient() {
  const [formData, setFormData] = useState({
    fullName: "",
    workEmail: "",
    countryCode: "PK",
    phone: "",
    company: "",
    teamSize: "11-50",
    interest: PRODUCT_OPTIONS[0],
    preferredDate: "",
    timeSlot: "10:00 AM PKT",
    notes: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [countryDropdownOpen, setCountryDropdownOpen] = useState(false);
  const [countrySearch, setCountrySearch] = useState("");
  const [interestDropdownOpen, setInterestDropdownOpen] = useState(false);
  const [teamSizeDropdownOpen, setTeamSizeDropdownOpen] = useState(false);
  const [timeSlotDropdownOpen, setTimeSlotDropdownOpen] = useState(false);
  const [dateDropdownOpen, setDateDropdownOpen] = useState(false);
  const [calendarView, setCalendarView] = useState({ year: 2026, month: 0 });
  const [todayIso, setTodayIso] = useState("");

  const pickerRef = useRef<HTMLDivElement | null>(null);
  const searchInputRef = useRef<HTMLInputElement | null>(null);
  const interestRef = useRef<HTMLDivElement | null>(null);
  const teamSizeRef = useRef<HTMLDivElement | null>(null);
  const timeSlotRef = useRef<HTMLDivElement | null>(null);
  const dateRef = useRef<HTMLDivElement | null>(null);

  const selectedCountry =
    ALL_COUNTRIES.find((c) => c.id === formData.countryCode) ??
    ALL_COUNTRIES.find((c) => c.id === "PK")!;

  function formatDisplayDate(isoDate: string) {
    if (!isoDate) return "";
    const [y, m, d] = isoDate.split("-");
    if (!y || !m || !d) return isoDate;
    return `${m}/${d}/${y}`;
  }

  function toIsoDate(year: number, month: number, day: number) {
    return `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
  }

  useEffect(() => {
    const now = new Date();
    setCalendarView({ year: now.getFullYear(), month: now.getMonth() });
    setTodayIso(toIsoDate(now.getFullYear(), now.getMonth(), now.getDate()));
  }, []);

  const firstDayOfMonth = new Date(
    calendarView.year,
    calendarView.month,
    1
  ).getDay();
  const daysInMonth = new Date(
    calendarView.year,
    calendarView.month + 1,
    0
  ).getDate();
  const daysInPrevMonth = new Date(
    calendarView.year,
    calendarView.month,
    0
  ).getDate();

  const calendarCells: { day: number; month: number; year: number; current: boolean }[] = [];
  for (let i = firstDayOfMonth - 1; i >= 0; i--) {
    const d = daysInPrevMonth - i;
    const m = calendarView.month === 0 ? 11 : calendarView.month - 1;
    const y = calendarView.month === 0 ? calendarView.year - 1 : calendarView.year;
    calendarCells.push({ day: d, month: m, year: y, current: false });
  }
  for (let d = 1; d <= daysInMonth; d++) {
    calendarCells.push({
      day: d,
      month: calendarView.month,
      year: calendarView.year,
      current: true,
    });
  }
  while (calendarCells.length < 42) {
    const d = calendarCells.length - (firstDayOfMonth + daysInMonth) + 1;
    const m = calendarView.month === 11 ? 0 : calendarView.month + 1;
    const y = calendarView.month === 11 ? calendarView.year + 1 : calendarView.year;
    calendarCells.push({ day: d, month: m, year: y, current: false });
  }

  useEffect(() => {
    function handleOutsideClick(e: MouseEvent) {
      if (
        pickerRef.current &&
        !pickerRef.current.contains(e.target as Node)
      ) {
        setCountryDropdownOpen(false);
      }
      if (
        interestRef.current &&
        !interestRef.current.contains(e.target as Node)
      ) {
        setInterestDropdownOpen(false);
      }
      if (
        teamSizeRef.current &&
        !teamSizeRef.current.contains(e.target as Node)
      ) {
        setTeamSizeDropdownOpen(false);
      }
      if (
        timeSlotRef.current &&
        !timeSlotRef.current.contains(e.target as Node)
      ) {
        setTimeSlotDropdownOpen(false);
      }
      if (dateRef.current && !dateRef.current.contains(e.target as Node)) {
        setDateDropdownOpen(false);
      }
    }

    function handleEscape(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setCountryDropdownOpen(false);
        setInterestDropdownOpen(false);
        setTeamSizeDropdownOpen(false);
        setTimeSlotDropdownOpen(false);
        setDateDropdownOpen(false);
      }
    }

    document.addEventListener("mousedown", handleOutsideClick);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  useEffect(() => {
    if (countryDropdownOpen) {
      setTimeout(() => {
        searchInputRef.current?.focus();
      }, 20);
    } else {
      setCountrySearch("");
    }
  }, [countryDropdownOpen]);

  const filteredCountries = useMemo(() => {
    const query = countrySearch.trim().toLowerCase();
    if (!query) return ALL_COUNTRIES;
    return ALL_COUNTRIES.filter(
      (c) =>
        c.name.toLowerCase().includes(query) ||
        c.dialCode.toLowerCase().includes(query) ||
        c.id.toLowerCase().includes(query)
    );
  }, [countrySearch]);

  function handleChange(
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >
  ) {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (submitError) setSubmitError("");
  }

  function handleCountrySelect(countryId: string) {
    setFormData((prev) => ({ ...prev, countryCode: countryId }));
    setCountryDropdownOpen(false);
    if (submitError) setSubmitError("");
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (submitting) return;

    const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY;
    if (!accessKey) {
      setSubmitError(
        "Form configuration is missing. Please email info@blackzero.org directly."
      );
      return;
    }

    setSubmitting(true);
    setSubmitError("");

    const fullPhone = formData.phone.trim()
      ? `${selectedCountry.dialCode} ${formData.phone.trim()}`
      : "Not provided";
    const teamSizeLabel =
      TEAM_SIZE_OPTIONS.find((o) => o.value === formData.teamSize)?.label ??
      formData.teamSize;
    const formattedDate = formData.preferredDate
      ? formatDisplayDate(formData.preferredDate)
      : "Not specified";

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: accessKey,
          subject: `New Demo Request: ${formData.interest} (${formData.company})`,
          from_name: "BlackZero Technologies Website",
          replyto: formData.workEmail,
          name: formData.fullName,
          email: formData.workEmail,
          phone: fullPhone,
          country: selectedCountry.name,
          company: formData.company,
          interest: formData.interest,
          team_size: teamSizeLabel,
          preferred_date: formattedDate,
          time_slot: formData.timeSlot,
          message: formData.notes.trim() || "No additional notes provided.",
        }),
      });

      const data = await response.json().catch(() => ({}));

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Submission failed");
      }

      setSubmitted(true);
    } catch (err) {
      console.error("Web3Forms demo submission error:", err);
      setSubmitError(
        err instanceof Error && err.message
          ? err.message
          : "Unable to send your demo request right now. Please try again or email info@blackzero.org directly."
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <main className="demo-font relative min-h-screen bg-[#F5F2ED] text-[#0B0A08]">
      <style>{`
        @import url("https://fonts.googleapis.com/css2?family=Merriweather:wght@400;700;900&family=Source+Sans+3:wght@300;400;600;700&display=swap");

        .demo-font {
          font-family: "Source Sans 3", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
        }

        .demo-heading-font {
          font-family: "Merriweather", Georgia, serif;
          font-weight: 700;
          text-shadow: 3px 3px 0px rgba(167, 93, 32, 0.14);
        }

        .demo-hero-grid {
          background-color: #2A1A10;
          background-image:
            radial-gradient(circle at 88% 72%, rgba(231, 161, 109, 0.22) 0%, rgba(167, 93, 32, 0.14) 28%, rgba(42, 26, 16, 0) 58%),
            linear-gradient(to right, rgba(255, 255, 255, 0.05) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(255, 255, 255, 0.05) 1px, transparent 1px);
          background-size: 100% 100%, 72px 72px, 72px 72px;
        }

        .no-scrollbar::-webkit-scrollbar {
          display: none;
        }

        .no-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>

      {/* HERO SECTION */}
      <section className="demo-hero-grid relative -mt-32 overflow-hidden border-b border-[#F0D4BB] px-4 pt-36 pb-14 sm:px-6 sm:pt-42 sm:pb-20 lg:px-12">
        <div className="relative z-10 mx-auto max-w-[920px] text-center">
          <span className="inline-block rounded-full border border-[#E7A16D]/30 bg-[#1A100A]/80 px-4 py-1.5 font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#E7A16D]">
            Live 30-Minute Session
          </span>
          <h1 className="demo-heading-font mt-5 text-[32px] font-bold leading-[1.12] tracking-[-0.025em] text-white sm:text-[54px] lg:text-[64px]">
            Schedule a <span className="text-[#E7A16D]">Tailored Demo</span>
          </h1>
          <p className="mx-auto mt-4 max-w-[680px] text-[16px] leading-[1.6] text-[#F5F2ED]/85 sm:mt-5 sm:text-[20px]">
            See how BlackZero ERP, CRM, AI Auditor, and custom enterprise systems
            fit your exact workflow with our solutions architects.
          </p>
        </div>
      </section>

      {/* MAIN CONTENT */}
      <div className="mx-auto max-w-[1240px] px-4 py-10 sm:px-8 sm:py-16 lg:px-12">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[0.85fr_1.15fr] lg:gap-10">
          {/* LEFT: WHAT TO EXPECT & DIRECT CHANNELS */}
          <aside className="flex flex-col justify-between rounded-[22px] border border-[#E7A16D]/20 bg-[#2A1A10] p-5 text-[#F5F2ED] shadow-[0_20px_50px_rgba(26,16,10,0.18)] sm:p-8">
            <div>
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#E7A16D]">
                What to Expect
              </p>
              <h2 className="demo-heading-font mt-2 text-[24px] leading-[1.2] text-white sm:text-[30px]">
                Built around your operations.
              </h2>

              <div className="mt-6 space-y-5 sm:mt-8 sm:space-y-6">
                {WALKTHROUGH_POINTS.map((item) => (
                  <div key={item.step} className="flex gap-3.5 sm:gap-4">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#E7A16D]/30 bg-[#1A100A] font-mono text-xs font-bold text-[#E7A16D]">
                      {item.step}
                    </span>
                    <div>
                      <h3 className="text-[16.5px] font-bold text-white sm:text-[17px]">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-[14.5px] leading-[1.6] text-[#F5F2ED]/75">
                        {item.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-8 border-t border-[#E7A16D]/20 pt-5 sm:mt-10 sm:pt-6">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#E7A16D]">
                Prefer to talk right away?
              </p>
              <div className="mt-3 flex flex-col gap-2.5 text-[15px]">
                <a
                  href="tel:+923244333267"
                  className="inline-flex items-center gap-2.5 font-semibold text-white transition-colors hover:text-[#E7A16D] active:text-[#E7A16D]"
                >
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#A75D20]/25 text-[#E7A16D]">
                    ☎
                  </span>
                  <span>+92 324 4333267</span>
                </a>
                <a
                  href="mailto:info@blackzero.org"
                  className="inline-flex items-center gap-2.5 font-semibold text-white transition-colors hover:text-[#E7A16D] active:text-[#E7A16D]"
                >
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#A75D20]/25 text-[#E7A16D]">
                    ✉
                  </span>
                  <span>info@blackzero.org</span>
                </a>
              </div>
            </div>
          </aside>

          {/* RIGHT: BOOKING FORM */}
          <div className="rounded-[22px] border border-[#F0D4BB] bg-[#FFFFFF] p-5 shadow-[0_16px_44px_rgba(42,26,16,0.06)] sm:p-9">
            {submitted ? (
              <div className="flex h-full flex-col items-center justify-center py-10 text-center sm:py-12">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#A75D20]/15 text-3xl text-[#A75D20]">
                  ✓
                </div>
                <h2 className="demo-heading-font mt-5 text-[26px] text-[#0B0A08] sm:text-[28px]">
                  Demo Request Received
                </h2>
                <p className="mt-3 max-w-[440px] text-[15.5px] leading-[1.6] text-[#0B0A08]/75">
                  Thank you,{" "}
                  <span className="font-semibold text-[#0B0A08]">
                    {formData.fullName}
                  </span>
                  . Our team will reach out to{" "}
                  <span className="font-semibold text-[#0B0A08]">
                    {formData.workEmail}
                  </span>{" "}
                  ({selectedCountry.dialCode} {formData.phone}) for{" "}
                  <span className="font-semibold text-[#A75D20]">
                    {formData.interest}
                  </span>{" "}
                  at{" "}
                  <span className="font-semibold text-[#0B0A08]">
                    {formData.timeSlot}
                  </span>
                  .
                </p>
                <div className="mt-8 flex w-full flex-col items-center justify-center gap-3 sm:w-auto sm:flex-row">
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="w-full cursor-pointer rounded-full border border-[#F0D4BB] px-6 py-2.5 text-sm font-semibold text-[#0B0A08] transition-colors hover:border-[#2A1A10] hover:bg-[#2A1A10] hover:text-white active:border-[#2A1A10] active:bg-[#2A1A10] active:text-white sm:w-auto"
                  >
                    Book Another Slot
                  </button>
                  <Link
                    href="/products"
                    className="w-full rounded-full bg-[#A75D20] px-6 py-2.5 text-center text-sm font-semibold text-white transition-colors hover:bg-[#E7A16D] active:bg-[#E7A16D] sm:w-auto"
                  >
                    Explore Products
                  </Link>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#F0D4BB] pb-4">
                  <div>
                    <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#A75D20]">
                      Demo Request Form
                    </p>
                    <h2 className="demo-heading-font mt-1 text-[22px] text-[#0B0A08] sm:text-[26px]">
                      Reserve your slot
                    </h2>
                  </div>
                  <span className="rounded-full border border-[#F0D4BB] bg-[#F5F2ED] px-3 py-1 font-mono text-[10.5px] font-semibold uppercase tracking-wider text-[#2A1A10]">
                    Reply within 24h
                  </span>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="fullName"
                      className="block text-[13.5px] font-semibold text-[#0B0A08]"
                    >
                      Full Name <span className="text-[#A75D20]">*</span>
                    </label>
                    <input
                      id="fullName"
                      name="fullName"
                      type="text"
                      required
                      value={formData.fullName}
                      onChange={handleChange}
                      placeholder="Alex Morgan"
                      className="mt-1.5 w-full rounded-[10px] border border-[#F0D4BB] bg-[#F5F2ED]/50 px-3.5 py-2.5 text-[14.5px] text-[#0B0A08] outline-none transition-colors focus:border-[#A75D20] focus:bg-white"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="workEmail"
                      className="block text-[13.5px] font-semibold text-[#0B0A08]"
                    >
                      Work Email <span className="text-[#A75D20]">*</span>
                    </label>
                    <input
                      id="workEmail"
                      name="workEmail"
                      type="email"
                      required
                      value={formData.workEmail}
                      onChange={handleChange}
                      placeholder="alex@company.com"
                      className="mt-1.5 w-full rounded-[10px] border border-[#F0D4BB] bg-[#F5F2ED]/50 px-3.5 py-2.5 text-[14.5px] text-[#0B0A08] outline-none transition-colors focus:border-[#A75D20] focus:bg-white"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="phone"
                      className="block text-[13.5px] font-semibold text-[#0B0A08]"
                    >
                      Phone / WhatsApp <span className="text-[#A75D20]">*</span>
                    </label>
                    <div
                      ref={pickerRef}
                      className="relative mt-1.5 flex rounded-[8px] border border-[#F0D4BB] bg-[#F5F2ED]/40 transition-colors focus-within:border-[#A75D20] focus-within:bg-[#FFFFFF] focus-within:ring-2 focus-within:ring-[#A75D20]/15"
                    >
                      <button
                        type="button"
                        onClick={() => setCountryDropdownOpen((prev) => !prev)}
                        aria-expanded={countryDropdownOpen}
                        aria-label="Choose country dialing code"
                        className="inline-flex shrink-0 cursor-pointer items-center gap-2 rounded-l-[8px] border-r border-[#F0D4BB] bg-[#F5F2ED] px-3 py-2.5 text-[14.5px] font-medium text-[#0B0A08] transition-colors hover:bg-[#F0D4BB]/40 active:bg-[#F0D4BB]/40"
                      >
                        <CountryFlagSvg country={selectedCountry} />
                        <span>{selectedCountry.dialCode}</span>
                        <svg
                          aria-hidden="true"
                          width="14"
                          height="14"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.2"
                          className="text-[#0B0A08]/60"
                        >
                          <path d="M6 9l6 6 6-6" />
                        </svg>
                      </button>

                      <input
                        id="phone"
                        name="phone"
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="324 4333267"
                        className="w-full min-w-0 rounded-r-[8px] bg-transparent px-3.5 py-2.5 text-[14.5px] text-[#0B0A08] placeholder-[#0B0A08]/40 outline-none"
                      />

                      {/* COMPACT COUNTRY DROPDOWN */}
                      {countryDropdownOpen && (
                        <div className="absolute top-full left-0 z-30 mt-1.5 w-64 max-w-[calc(100vw-3rem)] overflow-hidden rounded-[8px] border border-[#F0D4BB] bg-[#FFFFFF] shadow-[0_12px_30px_rgba(42,26,16,0.14)]">
                          <div className="border-b border-[#F0D4BB] p-2">
                            <input
                              ref={searchInputRef}
                              type="text"
                              value={countrySearch}
                              onChange={(e) => setCountrySearch(e.target.value)}
                              placeholder="Filter by country or code..."
                              className="w-full rounded-[6px] border border-[#F0D4BB] bg-[#F5F2ED] px-3 py-1.5 text-[13.5px] text-[#0B0A08] placeholder-[#0B0A08]/40 outline-none focus:border-[#A75D20] focus:bg-[#FFFFFF]"
                            />
                          </div>

                          <div className="no-scrollbar max-h-60 overflow-y-auto py-1">
                            {filteredCountries.length > 0 ? (
                              filteredCountries.map((country) => (
                                <button
                                  key={country.id}
                                  type="button"
                                  onClick={() => handleCountrySelect(country.id)}
                                  className={`flex w-full cursor-pointer items-center justify-between gap-2 px-3.5 py-2 text-left text-[14px] transition-colors hover:bg-[#F5F2ED] active:bg-[#F5F2ED] ${
                                    country.id === selectedCountry.id
                                      ? "bg-[#F5F2ED] font-semibold text-[#A75D20]"
                                      : "text-[#0B0A08]"
                                  }`}
                                >
                                  <span className="flex min-w-0 items-center gap-2.5">
                                    <CountryFlagSvg country={country} />
                                    <span className="truncate">
                                      {country.name}
                                    </span>
                                  </span>
                                  <span className="shrink-0 text-[13px] font-medium text-[#0B0A08]/60">
                                    {country.dialCode}
                                  </span>
                                </button>
                              ))
                            ) : (
                              <div className="px-3.5 py-4 text-center text-[13px] text-[#0B0A08]/60">
                                No matching country
                              </div>
                            )}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="company"
                      className="block text-[13.5px] font-semibold text-[#0B0A08]"
                    >
                      Company Name <span className="text-[#A75D20]">*</span>
                    </label>
                    <input
                      id="company"
                      name="company"
                      type="text"
                      required
                      value={formData.company}
                      onChange={handleChange}
                      placeholder="Acme Traders"
                      className="mt-1.5 w-full rounded-[10px] border border-[#F0D4BB] bg-[#F5F2ED]/50 px-3.5 py-2.5 text-[14.5px] text-[#0B0A08] outline-none transition-colors focus:border-[#A75D20] focus:bg-white"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div ref={interestRef} className="relative">
                    <label
                      htmlFor="interest-trigger"
                      className="block text-[13.5px] font-semibold text-[#0B0A08]"
                    >
                      Product or Service Interest
                    </label>
                    <button
                      id="interest-trigger"
                      type="button"
                      onClick={() => setInterestDropdownOpen((prev) => !prev)}
                      aria-expanded={interestDropdownOpen}
                      aria-haspopup="listbox"
                      className={`mt-1.5 flex w-full cursor-pointer items-center justify-between gap-2 rounded-[10px] border px-3.5 py-2.5 text-left text-[14.5px] text-[#0B0A08] outline-none transition-colors ${
                        interestDropdownOpen
                          ? "border-[#A75D20] bg-white ring-2 ring-[#A75D20]/15"
                          : "border-[#F0D4BB] bg-[#F5F2ED]/50 hover:border-[#A75D20]/60 hover:bg-white active:border-[#A75D20] active:bg-white"
                      }`}
                    >
                      <span className="truncate font-medium">
                        {formData.interest}
                      </span>
                      <svg
                        aria-hidden="true"
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.2"
                        className={`shrink-0 text-[#0B0A08]/60 transition-transform duration-200 ${
                          interestDropdownOpen
                            ? "rotate-180 text-[#A75D20]"
                            : ""
                        }`}
                      >
                        <path d="M6 9l6 6 6-6" />
                      </svg>
                    </button>

                    {interestDropdownOpen && (
                      <div
                        role="listbox"
                        className="absolute top-full left-0 z-30 mt-1.5 w-full overflow-hidden rounded-[12px] border border-[#F0D4BB] bg-[#FFFFFF] shadow-[0_16px_38px_rgba(42,26,16,0.14)]"
                      >
                        <div className="no-scrollbar max-h-72 overflow-y-auto py-1.5">
                          {/* Products Group */}
                          <div className="px-3.5 pt-2 pb-1 font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-[#A75D20]">
                            Products
                          </div>
                          {PRODUCT_OPTIONS.map((item) => {
                            const selected = formData.interest === item;
                            return (
                              <button
                                key={item}
                                type="button"
                                role="option"
                                aria-selected={selected}
                                onClick={() => {
                                  setFormData((prev) => ({
                                    ...prev,
                                    interest: item,
                                  }));
                                  setInterestDropdownOpen(false);
                                }}
                                className={`flex w-full cursor-pointer items-center justify-between gap-2 px-3.5 py-2 text-left text-[14px] transition-colors hover:bg-[#F5F2ED] active:bg-[#F5F2ED] ${
                                  selected
                                    ? "bg-[#F5F2ED] font-semibold text-[#A75D20]"
                                    : "text-[#0B0A08]"
                                }`}
                              >
                                <span className="truncate">{item}</span>
                                {selected && (
                                  <svg
                                    aria-hidden="true"
                                    width="14"
                                    height="14"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="2.6"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    className="shrink-0 text-[#A75D20]"
                                  >
                                    <path d="M20 6L9 17l-5-5" />
                                  </svg>
                                )}
                              </button>
                            );
                          })}

                          {/* Divider */}
                          <div className="my-1.5 border-t border-[#F0D4BB]" />

                          {/* Services Group */}
                          <div className="px-3.5 pt-1.5 pb-1 font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-[#A75D20]">
                            Services
                          </div>
                          {SERVICE_OPTIONS.map((item) => {
                            const selected = formData.interest === item;
                            return (
                              <button
                                key={item}
                                type="button"
                                role="option"
                                aria-selected={selected}
                                onClick={() => {
                                  setFormData((prev) => ({
                                    ...prev,
                                    interest: item,
                                  }));
                                  setInterestDropdownOpen(false);
                                }}
                                className={`flex w-full cursor-pointer items-center justify-between gap-2 px-3.5 py-2 text-left text-[14px] transition-colors hover:bg-[#F5F2ED] active:bg-[#F5F2ED] ${
                                  selected
                                    ? "bg-[#F5F2ED] font-semibold text-[#A75D20]"
                                    : "text-[#0B0A08]"
                                }`}
                              >
                                <span className="truncate">{item}</span>
                                {selected && (
                                  <svg
                                    aria-hidden="true"
                                    width="14"
                                    height="14"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="2.6"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    className="shrink-0 text-[#A75D20]"
                                  >
                                    <path d="M20 6L9 17l-5-5" />
                                  </svg>
                                )}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    )}
                  </div>

                  <div ref={teamSizeRef} className="relative">
                    <label
                      htmlFor="teamSize-trigger"
                      className="block text-[13.5px] font-semibold text-[#0B0A08]"
                    >
                      Team Size
                    </label>
                    <button
                      id="teamSize-trigger"
                      type="button"
                      onClick={() => setTeamSizeDropdownOpen((prev) => !prev)}
                      aria-expanded={teamSizeDropdownOpen}
                      aria-haspopup="listbox"
                      className={`mt-1.5 flex w-full cursor-pointer items-center justify-between gap-2 rounded-[10px] border px-3.5 py-2.5 text-left text-[14.5px] text-[#0B0A08] outline-none transition-colors ${
                        teamSizeDropdownOpen
                          ? "border-[#A75D20] bg-white ring-2 ring-[#A75D20]/15"
                          : "border-[#F0D4BB] bg-[#F5F2ED]/50 hover:border-[#A75D20]/60 hover:bg-white active:border-[#A75D20] active:bg-white"
                      }`}
                    >
                      <span className="truncate font-medium">
                        {TEAM_SIZE_OPTIONS.find(
                          (o) => o.value === formData.teamSize
                        )?.label ?? formData.teamSize}
                      </span>
                      <svg
                        aria-hidden="true"
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.2"
                        className={`shrink-0 text-[#0B0A08]/60 transition-transform duration-200 ${
                          teamSizeDropdownOpen
                            ? "rotate-180 text-[#A75D20]"
                            : ""
                        }`}
                      >
                        <path d="M6 9l6 6 6-6" />
                      </svg>
                    </button>

                    {teamSizeDropdownOpen && (
                      <div
                        role="listbox"
                        className="absolute top-full left-0 z-30 mt-1.5 w-full overflow-hidden rounded-[12px] border border-[#F0D4BB] bg-[#FFFFFF] shadow-[0_16px_38px_rgba(42,26,16,0.14)]"
                      >
                        <div className="no-scrollbar max-h-72 overflow-y-auto py-1.5">
                          {TEAM_SIZE_OPTIONS.map((option) => {
                            const selected = formData.teamSize === option.value;
                            return (
                              <button
                                key={option.value}
                                type="button"
                                role="option"
                                aria-selected={selected}
                                onClick={() => {
                                  setFormData((prev) => ({
                                    ...prev,
                                    teamSize: option.value,
                                  }));
                                  setTeamSizeDropdownOpen(false);
                                }}
                                className={`flex w-full cursor-pointer items-center justify-between gap-2 px-3.5 py-2 text-left text-[14px] transition-colors hover:bg-[#F5F2ED] active:bg-[#F5F2ED] ${
                                  selected
                                    ? "bg-[#F5F2ED] font-semibold text-[#A75D20]"
                                    : "text-[#0B0A08]"
                                }`}
                              >
                                <span className="truncate">{option.label}</span>
                                {selected && (
                                  <svg
                                    aria-hidden="true"
                                    width="14"
                                    height="14"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="2.6"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    className="shrink-0 text-[#A75D20]"
                                  >
                                    <path d="M20 6L9 17l-5-5" />
                                  </svg>
                                )}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div ref={dateRef} className="relative">
                    <label
                      htmlFor="preferredDate-trigger"
                      className="block text-[13.5px] font-semibold text-[#0B0A08]"
                    >
                      Preferred Date
                    </label>
                    <button
                      id="preferredDate-trigger"
                      type="button"
                      onClick={() => setDateDropdownOpen((prev) => !prev)}
                      aria-expanded={dateDropdownOpen}
                      aria-haspopup="dialog"
                      className={`mt-1.5 flex w-full cursor-pointer items-center justify-between gap-2 rounded-[10px] border px-3.5 py-2.5 text-left text-[14.5px] outline-none transition-colors ${
                        dateDropdownOpen
                          ? "border-[#A75D20] bg-white ring-2 ring-[#A75D20]/15"
                          : "border-[#F0D4BB] bg-[#F5F2ED]/50 hover:border-[#A75D20]/60 hover:bg-white active:border-[#A75D20] active:bg-white"
                      }`}
                    >
                      <span
                        className={
                          formData.preferredDate
                            ? "font-medium text-[#0B0A08]"
                            : "text-[#0B0A08]/45"
                        }
                      >
                        {formData.preferredDate
                          ? formatDisplayDate(formData.preferredDate)
                          : "mm/dd/yyyy"}
                      </span>
                      <svg
                        aria-hidden="true"
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className={`shrink-0 transition-colors ${
                          dateDropdownOpen
                            ? "text-[#A75D20]"
                            : "text-[#0B0A08]/60"
                        }`}
                      >
                        <rect x="3" y="4" width="18" height="18" rx="2" />
                        <path d="M16 2v4M8 2v4M3 10h18" />
                      </svg>
                    </button>

                    {dateDropdownOpen && (
                      <div
                        role="dialog"
                        aria-label="Choose preferred date"
                        className="absolute top-full left-0 z-30 mt-1.5 w-full max-w-[320px] overflow-hidden rounded-[12px] border border-[#F0D4BB] bg-[#FFFFFF] p-3 shadow-[0_16px_38px_rgba(42,26,16,0.14)] sm:w-[290px]"
                      >
                        {/* Header */}
                        <div className="flex items-center justify-between pb-2.5">
                          <span className="text-[14px] font-bold text-[#0B0A08]">
                            {MONTH_NAMES[calendarView.month]}{" "}
                            {calendarView.year}
                          </span>
                          <div className="flex items-center gap-1">
                            <button
                              type="button"
                              aria-label="Previous month"
                              onClick={() =>
                                setCalendarView((prev) =>
                                  prev.month === 0
                                    ? { year: prev.year - 1, month: 11 }
                                    : { year: prev.year, month: prev.month - 1 }
                                )
                              }
                              className="inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-[7px] text-[#0B0A08]/70 transition-colors hover:bg-[#F5F2ED] hover:text-[#A75D20] active:bg-[#F5F2ED] active:text-[#A75D20]"
                            >
                              <svg
                                aria-hidden="true"
                                width="15"
                                height="15"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2.2"
                              >
                                <path d="M15 18l-6-6 6-6" />
                              </svg>
                            </button>
                            <button
                              type="button"
                              aria-label="Next month"
                              onClick={() =>
                                setCalendarView((prev) =>
                                  prev.month === 11
                                    ? { year: prev.year + 1, month: 0 }
                                    : { year: prev.year, month: prev.month + 1 }
                                )
                              }
                              className="inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-[7px] text-[#0B0A08]/70 transition-colors hover:bg-[#F5F2ED] hover:text-[#A75D20] active:bg-[#F5F2ED] active:text-[#A75D20]"
                            >
                              <svg
                                aria-hidden="true"
                                width="15"
                                height="15"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2.2"
                              >
                                <path d="M9 18l6-6-6-6" />
                              </svg>
                            </button>
                          </div>
                        </div>

                        {/* Weekdays */}
                        <div className="grid grid-cols-7 gap-1 pb-1 text-center font-mono text-[10.5px] font-semibold text-[#A75D20]">
                          {WEEKDAYS.map((day) => (
                            <div key={day} className="py-1">
                              {day}
                            </div>
                          ))}
                        </div>

                        {/* Days Grid */}
                        <div className="grid grid-cols-7 gap-1 text-center">
                          {calendarCells.map((cell, idx) => {
                            const cellIso = toIsoDate(
                              cell.year,
                              cell.month,
                              cell.day
                            );
                            const isSelected =
                              formData.preferredDate === cellIso;
                            const isToday = Boolean(todayIso) && cellIso === todayIso;

                            return (
                              <button
                                key={`${cellIso}-${idx}`}
                                type="button"
                                onClick={() => {
                                  setFormData((prev) => ({
                                    ...prev,
                                    preferredDate: cellIso,
                                  }));
                                  setCalendarView({
                                    year: cell.year,
                                    month: cell.month,
                                  });
                                  setDateDropdownOpen(false);
                                }}
                                className={`flex h-8 w-full cursor-pointer items-center justify-center rounded-[7px] text-[13px] transition-colors ${
                                  isSelected
                                    ? "bg-[#A75D20] font-semibold text-white"
                                    : isToday
                                    ? "border border-[#A75D20] font-semibold text-[#A75D20] hover:bg-[#F5F2ED] active:bg-[#F5F2ED]"
                                    : cell.current
                                    ? "text-[#0B0A08] hover:bg-[#F5F2ED] active:bg-[#F5F2ED]"
                                    : "text-[#0B0A08]/35 hover:bg-[#F5F2ED] active:bg-[#F5F2ED]"
                                }`}
                              >
                                {cell.day}
                              </button>
                            );
                          })}
                        </div>

                        {/* Footer */}
                        <div className="mt-2.5 flex items-center justify-between border-t border-[#F0D4BB] pt-2 text-[12.5px] font-semibold">
                          <button
                            type="button"
                            onClick={() => {
                              setFormData((prev) => ({
                                ...prev,
                                preferredDate: "",
                              }));
                              setDateDropdownOpen(false);
                            }}
                            className="cursor-pointer rounded-[6px] px-2 py-1 text-[#0B0A08]/70 transition-colors hover:bg-[#F5F2ED] hover:text-[#A75D20] active:bg-[#F5F2ED] active:text-[#A75D20]"
                          >
                            Clear
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              const now = new Date();
                              const currentIso = toIsoDate(
                                now.getFullYear(),
                                now.getMonth(),
                                now.getDate()
                              );
                              setCalendarView({
                                year: now.getFullYear(),
                                month: now.getMonth(),
                              });
                              setTodayIso(currentIso);
                              setFormData((prev) => ({
                                ...prev,
                                preferredDate: currentIso,
                              }));
                              setDateDropdownOpen(false);
                            }}
                            className="cursor-pointer rounded-[6px] px-2 py-1 text-[#A75D20] transition-colors hover:bg-[#F5F2ED] active:bg-[#F5F2ED]"
                          >
                            Today
                          </button>
                        </div>
                      </div>
                    )}
                  </div>

                  <div ref={timeSlotRef} className="relative">
                    <label
                      htmlFor="timeSlot-trigger"
                      className="block text-[13.5px] font-semibold text-[#0B0A08]"
                    >
                      Preferred Time Slot (24h)
                    </label>
                    <button
                      id="timeSlot-trigger"
                      type="button"
                      onClick={() => setTimeSlotDropdownOpen((prev) => !prev)}
                      aria-expanded={timeSlotDropdownOpen}
                      aria-haspopup="listbox"
                      className={`mt-1.5 flex w-full cursor-pointer items-center justify-between gap-2 rounded-[10px] border px-3.5 py-2.5 text-left text-[14.5px] text-[#0B0A08] outline-none transition-colors ${
                        timeSlotDropdownOpen
                          ? "border-[#A75D20] bg-white ring-2 ring-[#A75D20]/15"
                          : "border-[#F0D4BB] bg-[#F5F2ED]/50 hover:border-[#A75D20]/60 hover:bg-white active:border-[#A75D20] active:bg-white"
                      }`}
                    >
                      <span className="truncate font-medium">
                        {formData.timeSlot}
                      </span>
                      <svg
                        aria-hidden="true"
                        width="16"
                        height="16"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.2"
                        className={`shrink-0 text-[#0B0A08]/60 transition-transform duration-200 ${
                          timeSlotDropdownOpen
                            ? "rotate-180 text-[#A75D20]"
                            : ""
                        }`}
                      >
                        <path d="M6 9l6 6 6-6" />
                      </svg>
                    </button>

                    {timeSlotDropdownOpen && (
                      <div
                        role="listbox"
                        className="absolute top-full left-0 z-30 mt-1.5 w-full overflow-hidden rounded-[12px] border border-[#F0D4BB] bg-[#FFFFFF] shadow-[0_16px_38px_rgba(42,26,16,0.14)]"
                      >
                        <div className="no-scrollbar max-h-72 overflow-y-auto py-1.5">
                          {TIME_SLOTS.map((slot) => {
                            const selected = formData.timeSlot === slot;
                            return (
                              <button
                                key={slot}
                                type="button"
                                role="option"
                                aria-selected={selected}
                                onClick={() => {
                                  setFormData((prev) => ({
                                    ...prev,
                                    timeSlot: slot,
                                  }));
                                  setTimeSlotDropdownOpen(false);
                                }}
                                className={`flex w-full cursor-pointer items-center justify-between gap-2 px-3.5 py-2 text-left text-[14px] transition-colors hover:bg-[#F5F2ED] active:bg-[#F5F2ED] ${
                                  selected
                                    ? "bg-[#F5F2ED] font-semibold text-[#A75D20]"
                                    : "text-[#0B0A08]"
                                }`}
                              >
                                <span className="truncate">{slot}</span>
                                {selected && (
                                  <svg
                                    aria-hidden="true"
                                    width="14"
                                    height="14"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="2.6"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    className="shrink-0 text-[#A75D20]"
                                  >
                                    <path d="M20 6L9 17l-5-5" />
                                  </svg>
                                )}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="notes"
                    className="block text-[13.5px] font-semibold text-[#0B0A08]"
                  >
                    Tell us about your requirements (optional)
                  </label>
                  <textarea
                    id="notes"
                    name="notes"
                    rows={3}
                    value={formData.notes}
                    onChange={handleChange}
                    placeholder="Share the modules, integrations, or challenges you want to cover..."
                    className="mt-1.5 w-full resize-none rounded-[10px] border border-[#F0D4BB] bg-[#F5F2ED]/50 px-3.5 py-2.5 text-[14.5px] text-[#0B0A08] outline-none transition-colors focus:border-[#A75D20] focus:bg-white"
                  />
                </div>

                {submitError && (
                  <div className="rounded-[10px] border border-[#DC2626]/20 bg-[#FEF2F2] px-4 py-3 text-[14px] text-[#991B1B]">
                    {submitError}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full cursor-pointer rounded-full bg-[#A75D20] px-6 py-3.5 text-[15px] font-semibold text-white shadow-[0_8px_22px_rgba(167,93,32,0.28)] transition-all duration-200 hover:bg-[#E7A16D] active:scale-[0.99] active:bg-[#E7A16D] disabled:cursor-not-allowed disabled:opacity-70"
                >
                  {submitting ? "Sending Request..." : "Confirm Demo Request"}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}