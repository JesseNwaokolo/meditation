import Svg, { Circle, Path } from "react-native-svg";

const PlayButton = ({bgColor, color}: {bgColor?: string, color?: string}) => {
  return (
    <Svg
      width="40"
      height="40"
      viewBox="0 0 40 40"
      fill="none"
      // xmlns="http://www.w3.org/2000/svg"
    >
      <Circle cx="20" cy="20" r="20" fill={bgColor || "white"} />
      <Path
        d="M25.1641 18.5735L17.5064 14.222C16.3918 13.5906 15 14.3813 15 15.6441V24.3528C15 25.6213 16.3918 26.4119 17.5064 25.7749L25.1641 21.4233C26.2786 20.7919 26.2786 19.2106 25.1641 18.5735Z"
        fill={color || "#3F414E"}
      />
    </Svg>
  );
};

export default PlayButton;
