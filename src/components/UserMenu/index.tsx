import type { FC } from "react";
import { LargeMenu } from "./components/LargeMenu";
import type { UserMenuProps } from "./types";

export const UserMenu: FC<Props & UserMenuProps> = ({ variant = "large", ...rest }) => {

    if (variant === "large") {
        return <LargeMenu {...rest} />
    }

    return <></>
}

interface Props {
    variant?: 'large' | 'small';
}