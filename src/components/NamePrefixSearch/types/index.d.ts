import prefixData from "../prefix.json";

type PrefixType = (typeof prefixData)[number]["value"];

export type { PrefixType };