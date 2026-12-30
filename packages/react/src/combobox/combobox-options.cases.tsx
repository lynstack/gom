import type {
  ComboboxOption,
  ComboboxOptionGroup,
} from "@lynstack/gom-react/combobox";

/** Cities whose labels have marks, two of which start with Đ. One cannot be chosen, and one has another name. */
const CITIES: readonly ComboboxOption[] = [
  { label: "Hà Nội", value: "ha-noi" },
  { label: "Đà Nẵng", value: "da-nang" },
  { disabled: true, label: "Huế", value: "hue" },
  { label: "Đồng Hới", value: "dong-hoi" },
  {
    keywords: ["Sài Gòn"],
    label: "TP. Hồ Chí Minh",
    value: "ho-chi-minh",
  },
];

/** Voices under the language they read in, with stacked accents: the first is too long for a narrow list, and one cannot be chosen. */
const VOICES: readonly ComboboxOptionGroup[] = [
  {
    label: "Tiếng Việt: ẤỄỖỰ",
    options: [
      {
        description: "ẤỄỖỰ: đọc chậm rãi, rõ từng chữ",
        label: "Tiếng Việt (Ấ, Ễ, ỗ, ự) — giọng miền Bắc",
        value: "bac",
      },
      {
        description: "Ấm, hơi trầm",
        label: "Đà Nẵng — giọng miền Trung",
        value: "trung",
      },
      { disabled: true, label: "Sài Gòn — giọng miền Nam", value: "nam" },
    ],
  },
  { label: "English", options: [{ label: "English — Sam", value: "sam" }] },
];

/** People, one of whose names starts with a capital that has stacked accents. */
const PEOPLE: readonly ComboboxOption[] = [
  { description: "lan@vi.du", label: "Nguyễn Ánh Lan", value: "lan" },
  { description: "minh@vi.du", label: "Trần Đức Minh", value: "minh" },
  { description: "ngoc@vi.du", label: "Lê Thị Ngọc", value: "ngoc" },
  { description: "en@vi.du", label: "Ễn Hoàng Yến", value: "en" },
];

export { CITIES, PEOPLE, VOICES };
