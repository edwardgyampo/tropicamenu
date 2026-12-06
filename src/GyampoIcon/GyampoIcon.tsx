import { Icon } from "@iconify/react";
import type { ComponentProps } from "react";
import { classNameFrom } from "../GyampoComponent/GyampoComponent";
import "./GyampoIcon.css";

export type GyampoIconComponent = typeof GyampoIcon;

export const GyampoIcon = (props: ComponentProps<"span"> & { icon: string }) => {
    const { icon, className } = props;

    return <Icon
        className={classNameFrom([
            "GyampoIcon",
            className
        ])}
        icon={icon} />;
}