import { CircularProgress, Stack, StackProps } from "@mui/material";
import { useEffect, useState } from "react";
import {
  Cloud,
  renderSimpleIcon,
  fetchSimpleIcons,
  SimpleIcon,
  ICloud,
} from "react-icon-cloud";

const cloudProps: Omit<ICloud, "children"> = {
  options: {
    clickToFront: 500,
    depth: 1,
    imageScale: 1.8,
    initial: [0.1, -0.1],
    outlineColour: "#0000",
    reverse: true,
    tooltip: "native",
    tooltipDelay: 0,
    wheelZoom: false,
    maxSpeed: 0.03,
    minSpeed: 0.01,
  },
};

const fetchIcons = (slugs: string[]): JSX.Element[] | null => {
  const [icons, setIcons] = useState<
    | {
        simpleIcons: Record<string, SimpleIcon>;
        allIcon: Record<string, { title: string; hex: string; slug: string }>;
      }
    | undefined
  >(undefined);
  useEffect(() => {
    fetchSimpleIcons({ slugs }).then(setIcons);
  }, [slugs]); 
  if (icons) {
    return Object.values(icons.simpleIcons).map((icon) =>
      renderSimpleIcon({
        icon,
        size: 42,
        aProps: {
          onClick: (e: any) => e.preventDefault(),
        },
      })
    );
  }

  return null;
};

const slugs = [
  "kalilinux",
  "metasploit",
  "wireshark",
  "docker",
  "kubernetes",
  "github",
  "gitlab",
  "visualstudiocode",
  "python",
  "nodedotjs",
  "cloudflare",
  "nginx",
  "apache",
  "cisco",
  "fortinet",
  "paloalto",
  "gnubash",
  "burpsuite",
  "hackthebox",
  "tryhackme",
  "torproject",
];

interface Props extends StackProps {
  iconScale?: number;
}

const IconCloud = ({ iconScale = 1.8, ...props }: Props) => {
  const icons = fetchIcons(slugs);

  return (
    <Stack
      {...props}
      sx={{
        height: "100%",
        width: "100%",
        justifyContent: "center",
        alignItems: "center",
        ...props.sx,
      }}
    >
      {icons === null ? (
        <CircularProgress />
      ) : (
        <Cloud
          {...cloudProps}
          options={{ ...cloudProps.options, imageScale: iconScale }}
        >
          {icons}
        </Cloud>
      )}
    </Stack>
  );
};
export default IconCloud;
