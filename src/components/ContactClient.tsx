"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import type { DirectContactCard } from "../app/contact/page";

interface ContactClientProps {
  directContacts: DirectContactCard[];
  subjectOptions: string[];
  companySizes: string[];
}

interface ContactFormState {
  name: string;
  countryCode: string;
  phone: string;
  email: string;
  company: string;
  subject: string;
  companySize: string;
  message: string;
}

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
      className="shrink-0 rounded-[2px] border border-[#E5E7EB]"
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

function DirectContactIcon({ type }: { type: "calendar" | "support" }) {
  if (type === "support") {
    return (
      <svg
        aria-hidden="true"
        width="54"
        height="54"
        viewBox="0 0 64 64"
        fill="none"
        className="shrink-0"
      >
        <path
          d="M16 33V29C16 20.1634 23.1634 13 32 13C40.8366 13 48 20.1634 48 29V33"
          stroke="#001845"
          strokeWidth="3.5"
          strokeLinecap="round"
        />
        <rect
          x="11"
          y="29"
          width="9"
          height="16"
          rx="4.5"
          fill="#ff4f00"
          stroke="#001845"
          strokeWidth="2.8"
        />
        <rect
          x="44"
          y="29"
          width="9"
          height="16"
          rx="4.5"
          fill="#ff4f00"
          stroke="#001845"
          strokeWidth="2.8"
        />
        <path
          d="M48 45C48 50.5 43.5 54 37 54H32"
          stroke="#001845"
          strokeWidth="3.2"
          strokeLinecap="round"
        />
        <rect x="27" y="51" width="9" height="6" rx="3" fill="#001845" />
      </svg>
    );
  }

  return (
    <svg
      aria-hidden="true"
      width="54"
      height="54"
      viewBox="0 0 64 64"
      fill="none"
      className="shrink-0"
    >
      <g transform="rotate(-8 32 32)">
        <rect
          x="12"
          y="14"
          width="40"
          height="38"
          rx="6"
          fill="#FFFFFF"
          stroke="#001845"
          strokeWidth="3"
        />
        <path
          d="M12 20C12 16.6863 14.6863 14 18 14H46C49.3137 14 52 16.6863 52 20V25H12V20Z"
          fill="#ff4f00"
        />
        <path
          d="M22 10V18M42 10V18"
          stroke="#001845"
          strokeWidth="3.2"
          strokeLinecap="round"
        />
        <text
          x="32"
          y="42"
          textAnchor="middle"
          fill="#001845"
          fontSize="15"
          fontWeight="700"
          fontFamily="Inter, sans-serif"
        >
          31
        </text>
      </g>
    </svg>
  );
}

export default function ContactClient({
  directContacts,
  companySizes,
}: ContactClientProps) {
  const [formData, setFormData] = useState<ContactFormState>({
    name: "",
    countryCode: "PK",
    phone: "",
    email: "",
    company: "",
    subject: "",
    companySize: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState<boolean>(false);
  const [submittedSnapshot, setSubmittedSnapshot] = useState<{
    name: string;
    email: string;
  }>({ name: "", email: "" });
  const [submitting, setSubmitting] = useState<boolean>(false);
  const [submitError, setSubmitError] = useState<string>("");
  const [countryDropdownOpen, setCountryDropdownOpen] =
    useState<boolean>(false);
  const [countrySearch, setCountrySearch] = useState<string>("");

  const pickerRef = useRef<HTMLDivElement | null>(null);
  const searchInputRef = useRef<HTMLInputElement | null>(null);

  const selectedCountry =
    ALL_COUNTRIES.find((c) => c.id === formData.countryCode) ??
    ALL_COUNTRIES.find((c) => c.id === "PK")!;

  useEffect(() => {
    function handleOutsideClick(e: MouseEvent) {
      if (
        pickerRef.current &&
        !pickerRef.current.contains(e.target as Node)
      ) {
        setCountryDropdownOpen(false);
      }
    }

    function handleEscape(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setCountryDropdownOpen(false);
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
    if (submitted) {
      setSubmitted(false);
    }
    if (submitError) {
      setSubmitError("");
    }
  }

  function handleCountrySelect(countryId: string) {
    setFormData((prev) => ({ ...prev, countryCode: countryId }));
    setCountryDropdownOpen(false);
    if (submitted) {
      setSubmitted(false);
    }
    if (submitError) {
      setSubmitError("");
    }
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (submitting) return;

    setSubmitting(true);
    setSubmitError("");

    const fullPhone = formData.phone.trim()
      ? `${selectedCountry.dialCode} ${formData.phone.trim()}`
      : "Not provided";

    try {
      const response = await fetch(
        "https://formsubmit.co/ajax/info@blackzero.org",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            name: formData.name,
            email: formData.email,
            phone: fullPhone,
            country: selectedCountry.name,
            company: formData.company || "Not provided",
            topic: formData.subject,
            teamSize: formData.companySize,
            message: formData.message,
            _subject: `New Contact Inquiry: ${formData.subject}`,
            _replyto: formData.email,
            _template: "table",
            _captcha: "false",
          }),
        }
      );

      if (!response.ok) {
        throw new Error("Submission failed");
      }

      setSubmittedSnapshot({
        name: formData.name,
        email: formData.email,
      });
      setSubmitted(true);
      setFormData({
        name: "",
        countryCode: "PK",
        phone: "",
        email: "",
        company: "",
        subject: "",
        companySize: "",
        message: "",
      });
    } catch {
      setSubmitError(
        "Unable to send your message right now. Please try again or email info@blackzero.org directly."
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <main className="contact-page-font min-h-screen bg-white text-[#151828]">
      <style>{`
        @import url("https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=Merriweather:wght@400;700;900&display=swap");

        .contact-page-font {
          font-family: "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
        }

        .contact-hero-marker {
          font-family: "Merriweather", Georgia, serif;
          font-weight: 700;
          letter-spacing: 0.02em;
          text-shadow: 3px 3px 0px rgba(21, 24, 40, 0.14);
        }

        .no-scrollbar::-webkit-scrollbar {
          display: none;
        }

        .no-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>

      <div className="mx-auto max-w-[1240px] px-6 pt-10 pb-24 sm:px-10 sm:pt-14 sm:pb-28">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-14">
          {/* LEFT COLUMN: CONTACT US FORM */}
          <section id="contact-form" className="lg:col-span-7">
            <h1 className="contact-hero-marker text-[38px] font-bold tracking-[-0.025em] text-[#151828] sm:text-[46px]">
              Get in touch
            </h1>
            <p className="mt-2.5 text-[16.5px] text-[#4B5563]">
              Have a project in mind? Share your requirements below and our
              engineering specialists will follow up shortly.
            </p>

            <form onSubmit={handleSubmit} className="mt-8 space-y-5">
              {/* Row 1: Name & Phone Number */}
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-[14px] font-semibold text-[#151828]"
                  >
                    Full Name <span className="text-[#ff4f00]">*</span>
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Alex Morgan"
                    className="mt-2 w-full rounded-[6px] border border-[#D1D5DB] bg-white px-4 py-3 text-[15px] text-[#151828] placeholder-[#9CA3AF] outline-none transition-colors focus:border-[#001845] focus:ring-2 focus:ring-[#001845]/10"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-phone"
                    className="block text-[14px] font-semibold text-[#151828]"
                  >
                    Phone Number
                  </label>
                  <div
                    ref={pickerRef}
                    className="relative mt-2 flex rounded-[6px] border border-[#D1D5DB] bg-white transition-colors focus-within:border-[#001845] focus-within:ring-2 focus-within:ring-[#001845]/10"
                  >
                    <button
                      type="button"
                      onClick={() =>
                        setCountryDropdownOpen((prev) => !prev)
                      }
                      aria-expanded={countryDropdownOpen}
                      aria-label="Choose country dialing code"
                      className="inline-flex shrink-0 cursor-pointer items-center gap-2 rounded-l-[6px] border-r border-[#E5E7EB] bg-[#F9FAFB] px-3 py-3 text-[14.5px] font-medium text-[#151828] transition-colors hover:bg-[#F3F4F6]"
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
                        className="text-[#4B5563]"
                      >
                        <path d="M6 9l6 6 6-6" />
                      </svg>
                    </button>

                    <input
                      id="contact-phone"
                      name="phone"
                      type="tel"
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="324 4333267"
                      className="w-full rounded-r-[6px] bg-white px-3.5 py-3 text-[15px] text-[#151828] placeholder-[#9CA3AF] outline-none"
                    />

                    {/* COMPACT NORMAL COUNTRY DROPDOWN (NO VERTICAL SCROLLER) */}
                    {countryDropdownOpen && (
                      <div className="absolute top-full left-0 z-30 mt-1.5 w-64 overflow-hidden rounded-[8px] border border-[#E5E7EB] bg-white shadow-[0_12px_30px_rgba(15,23,42,0.12)]">
                        <div className="border-b border-[#E5E7EB] p-2">
                          <input
                            ref={searchInputRef}
                            type="text"
                            value={countrySearch}
                            onChange={(e) => setCountrySearch(e.target.value)}
                            placeholder="Filter by country or code..."
                            className="w-full rounded-[6px] border border-[#E5E7EB] bg-[#F9FAFB] px-3 py-1.5 text-[13.5px] text-[#151828] placeholder-[#9CA3AF] outline-none focus:border-[#001845] focus:bg-white"
                          />
                        </div>

                        <div className="no-scrollbar max-h-60 overflow-y-auto py-1">
                          {filteredCountries.length > 0 ? (
                            filteredCountries.map((country) => (
                              <button
                                key={country.id}
                                type="button"
                                onClick={() =>
                                  handleCountrySelect(country.id)
                                }
                                className={`flex w-full cursor-pointer items-center justify-between gap-2 px-3.5 py-2 text-left text-[14px] transition-colors hover:bg-[#F3F4F6] ${
                                  country.id === selectedCountry.id
                                    ? "bg-[#F8FAFC] font-semibold text-[#001845]"
                                    : "text-[#151828]"
                                }`}
                              >
                                <span className="flex min-w-0 items-center gap-2.5">
                                  <CountryFlagSvg country={country} />
                                  <span className="truncate">
                                    {country.name}
                                  </span>
                                </span>
                                <span className="shrink-0 text-[13px] font-medium text-[#6B7280]">
                                  {country.dialCode}
                                </span>
                              </button>
                            ))
                          ) : (
                            <div className="px-3.5 py-4 text-center text-[13px] text-[#6B7280]">
                              No matching country
                            </div>
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Row 2: Email & Company */}
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-[14px] font-semibold text-[#151828]"
                  >
                    Work Email <span className="text-[#ff4f00]">*</span>
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="name@company.com"
                    className="mt-2 w-full rounded-[6px] border border-[#D1D5DB] bg-white px-4 py-3 text-[15px] text-[#151828] placeholder-[#9CA3AF] outline-none transition-colors focus:border-[#001845] focus:ring-2 focus:ring-[#001845]/10"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-company"
                    className="block text-[14px] font-semibold text-[#151828]"
                  >
                    Organization
                  </label>
                  <input
                    id="contact-company"
                    name="company"
                    type="text"
                    value={formData.company}
                    onChange={handleChange}
                    placeholder="Your company name"
                    className="mt-2 w-full rounded-[6px] border border-[#D1D5DB] bg-white px-4 py-3 text-[15px] text-[#151828] placeholder-[#9CA3AF] outline-none transition-colors focus:border-[#001845] focus:ring-2 focus:ring-[#001845]/10"
                  />
                </div>
              </div>

              {/* Row 3: Subject (Free-Text Input) */}
              <div>
                <label
                  htmlFor="contact-subject"
                  className="block text-[14px] font-semibold text-[#151828]"
                >
                  Topic <span className="text-[#ff4f00]">*</span>
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  required
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="Enter your inquiry topic"
                  className="mt-2 w-full rounded-[6px] border border-[#D1D5DB] bg-white px-4 py-3 text-[15px] text-[#151828] placeholder-[#9CA3AF] outline-none transition-colors focus:border-[#001845] focus:ring-2 focus:ring-[#001845]/10"
                />
              </div>

              {/* Row 4: Your company size */}
              <div>
                <label
                  htmlFor="contact-company-size"
                  className="block text-[14px] font-semibold text-[#151828]"
                >
                  Team Size <span className="text-[#ff4f00]">*</span>
                </label>
                <div className="relative mt-2">
                  <select
                    id="contact-company-size"
                    name="companySize"
                    required
                    value={formData.companySize}
                    onChange={handleChange}
                    className="w-full appearance-none rounded-[6px] border border-[#D1D5DB] bg-white px-4 py-3 pr-10 text-[15px] text-[#151828] outline-none transition-colors focus:border-[#001845] focus:ring-2 focus:ring-[#001845]/10"
                  >
                    <option value="" disabled>
                      Choose your team size
                    </option>
                    {companySizes.map((size) => (
                      <option key={size} value={size}>
                        {size}
                      </option>
                    ))}
                  </select>
                  <svg
                    aria-hidden="true"
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    className="pointer-events-none absolute top-1/2 right-3.5 -translate-y-1/2 text-[#4B5563]"
                  >
                    <path d="M6 9l6 6 6-6" />
                  </svg>
                </div>
              </div>

              {/* Row 5: Message */}
              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-[14px] font-semibold text-[#151828]"
                >
                  Project Details <span className="text-[#ff4f00]">*</span>
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  required
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Describe your goals, timeline, or technical requirements"
                  className="mt-2 w-full rounded-[6px] border border-[#D1D5DB] bg-white px-4 py-3 text-[15px] text-[#151828] placeholder-[#9CA3AF] outline-none transition-colors focus:border-[#001845] focus:ring-2 focus:ring-[#001845]/10"
                />
              </div>

              {/* Submit Button + Confirmation */}
              <div className="pt-2">
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex cursor-pointer items-center justify-center rounded-[6px] bg-[#001845] px-8 py-3.5 text-[15.5px] font-semibold text-white shadow-[0_8px_20px_rgba(0,24,69,0.2)] transition-colors hover:bg-[#ff4f00] disabled:cursor-not-allowed disabled:opacity-70"
                >
                  {submitting ? "Sending..." : "Send Inquiry"}
                </button>

                {submitError && (
                  <div className="mt-4 rounded-[8px] border border-[#DC2626]/20 bg-[#FEF2F2] px-4 py-3.5 text-[14.5px] text-[#991B1B]">
                    {submitError}
                  </div>
                )}

                {submitted && (
                  <div className="mt-4 rounded-[8px] border border-[#001845]/15 bg-[#F8FAFC] px-4 py-3.5 text-[14.5px] text-[#151828]">
                    Thank you,{" "}
                    <strong className="font-semibold">
                      {submittedSnapshot.name || "there"}
                    </strong>
                    . We have received your message at BlackZero Technologies
                    and one of our specialists will reply to{" "}
                    <span className="font-medium text-[#ff4f00]">
                      {submittedSnapshot.email}
                    </span>{" "}
                    soon.
                  </div>
                )}
              </div>
            </form>
          </section>

          {/* RIGHT COLUMN: DIRECT CONTACTS */}
          <aside className="lg:col-span-5 lg:pl-4">
            <h2 className="contact-hero-marker text-[38px] font-bold tracking-[-0.025em] text-[#151828] sm:text-[46px]">
              Direct Channels
            </h2>
            <p className="mt-2.5 text-[16.5px] text-[#4B5563]">
              Speak with us directly or book a live video session
            </p>

            {/* Phone Number Row */}
            <a
              href="tel:+923244333267"
              className="mt-5 inline-flex items-center gap-2.5 text-[16px] font-semibold text-[#151828] transition-colors hover:text-[#ff4f00]"
            >
              <svg
                aria-hidden="true"
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="currentColor"
                className="text-[#001845]"
              >
                <path d="M6.62 10.79a15.053 15.053 0 006.59 6.59l2.2-2.2a1 1 0 011.01-.24c1.12.37 2.33.57 3.58.57a1 1 0 011 1V20a1 1 0 01-1 1C10.07 21 3 13.93 3 5a1 1 0 011-1h3.5a1 1 0 011 1c0 1.25.2 2.46.57 3.58a1 1 0 01-.25 1.01l-2.2 2.2z" />
              </svg>
              <span>+92 324 4333267</span>
            </a>

            {/* Top 3 Action Cards */}
            <div className="mt-6 space-y-4">
              {directContacts.slice(0, 3).map((card) => (
                <Link
                  key={card.id}
                  href={card.href}
                  className="group flex items-center gap-5 rounded-[10px] bg-[#F5F6F8] px-6 py-5 transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#ECEEF2] hover:shadow-[0_10px_24px_rgba(0,24,69,0.07)]"
                >
                  <DirectContactIcon type={card.type} />
                  <div>
                    <h3 className="text-[17px] font-bold text-[#151828] transition-colors group-hover:text-[#ff4f00]">
                      {card.title}
                    </h3>
                    <p className="mt-0.5 text-[14.5px] text-[#4B5563]">
                      {card.subtitle}
                    </p>
                  </div>
                </Link>
              ))}
            </div>

            {/* Subtle Divider */}
            <div className="mx-auto my-7 h-px w-24 bg-[#E5E7EB]" />

            {/* Support Requests Card */}
            {directContacts.slice(3).map((card) => (
              <a
                key={card.id}
                href={card.href}
                className="group flex items-center gap-5 rounded-[10px] bg-[#F5F6F8] px-6 py-5 transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#ECEEF2] hover:shadow-[0_10px_24px_rgba(0,24,69,0.07)]"
              >
                <DirectContactIcon type={card.type} />
                <div>
                  <h3 className="text-[17px] font-bold text-[#151828] transition-colors group-hover:text-[#ff4f00]">
                    {card.title}
                  </h3>
                  <p className="mt-0.5 text-[14.5px] text-[#4B5563]">
                    {card.subtitle}
                  </p>
                </div>
              </a>
            ))}

            {/* Office Location & Direct Email Card */}
            <div className="mt-7 rounded-[10px] border border-[#E5E7EB] bg-white p-6">
              <div className="text-[12px] font-bold tracking-[0.12em] text-[#ff4f00] uppercase">
                Head Office — Lahore
              </div>
              <p className="mt-2 text-[14.5px] leading-[1.6] text-[#374151]">
                50-52, E - III, Commercial Zone, Gulberg III, Lahore, Punjab
                54660, Pakistan
              </p>
              <a
                href="mailto:info@blackzero.org"
                className="mt-3 inline-block text-[14.5px] font-semibold text-[#001845] underline underline-offset-4 transition-colors hover:text-[#ff4f00]"
              >
                info@blackzero.org
              </a>
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}