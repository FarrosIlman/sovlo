export type GarmentPlateVariant =
  | "hero"
  | "kemeja"
  | "celana"
  | "overshirt"
  | "fabric";

interface GarmentPlateProps {
  variant: GarmentPlateVariant;
  className?: string;
}

export function GarmentPlate({
  variant,
  className = "w-full h-full",
}: GarmentPlateProps) {
  switch (variant) {
    case "hero":
      return (
        <svg
          viewBox="0 0 240 320"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
          className={className}
        >
          {/* Tailoring axis hairlines */}
          <line
            x1="120"
            y1="14"
            x2="120"
            y2="306"
            stroke="#8C8275"
            strokeWidth="0.8"
            strokeOpacity="0.45"
            strokeDasharray="3 4"
          />
          <line
            x1="34"
            y1="80"
            x2="206"
            y2="80"
            stroke="#8C8275"
            strokeWidth="0.7"
            strokeOpacity="0.35"
          />
          <line
            x1="34"
            y1="184"
            x2="206"
            y2="184"
            stroke="#8C8275"
            strokeWidth="0.7"
            strokeOpacity="0.35"
          />

          {/* Inner crisp collared shirt */}
          <path
            d="M 102 44 L 120 56 L 138 44 M 120 56 L 120 176"
            stroke="currentColor"
            strokeWidth="1.1"
            strokeOpacity="0.55"
          />

          {/* Layered open overshirt outline */}
          <path
            d="M 96 42 L 62 58 L 46 146 L 68 150 L 78 92 L 76 184 L 108 184 L 108 58 M 144 42 L 178 58 L 194 146 L 172 150 L 162 92 L 164 184 L 132 184 L 132 58"
            stroke="currentColor"
            strokeWidth="1.1"
            strokeOpacity="0.72"
          />

          {/* Straight-leg tailored trousers */}
          <path
            d="M 78 184 L 74 294 L 112 294 L 120 218 L 128 294 L 166 294 L 162 184"
            stroke="currentColor"
            strokeWidth="1.1"
            strokeOpacity="0.72"
          />
          {/* Clean vertical trouser crease lines */}
          <line
            x1="94"
            y1="194"
            x2="92"
            y2="290"
            stroke="currentColor"
            strokeWidth="0.8"
            strokeOpacity="0.32"
          />
          <line
            x1="146"
            y1="194"
            x2="148"
            y2="290"
            stroke="currentColor"
            strokeWidth="0.8"
            strokeOpacity="0.32"
          />
        </svg>
      );

    case "kemeja":
      return (
        <svg
          viewBox="0 0 240 280"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
          className={className}
        >
          {/* Relaxed collared button-up shirt */}
          <path
            d="M 94 42 Q 120 54 146 42 L 188 64 L 204 166 L 178 172 L 166 102 L 168 232 Q 120 242 72 232 L 74 102 L 62 172 L 36 166 L 52 64 Z"
            stroke="currentColor"
            strokeWidth="1.2"
            strokeOpacity="0.78"
          />
          {/* Collar fold */}
          <path
            d="M 94 42 L 106 72 L 120 60 L 134 72 L 146 42"
            stroke="currentColor"
            strokeWidth="1.1"
            strokeOpacity="0.78"
          />
          {/* Central placket & subtle cuff lines */}
          <line
            x1="120"
            y1="60"
            x2="120"
            y2="236"
            stroke="currentColor"
            strokeWidth="1"
            strokeOpacity="0.45"
          />
          <line
            x1="38"
            y1="156"
            x2="64"
            y2="161"
            stroke="currentColor"
            strokeWidth="1"
            strokeOpacity="0.45"
          />
          <line
            x1="202"
            y1="156"
            x2="176"
            y2="161"
            stroke="currentColor"
            strokeWidth="1"
            strokeOpacity="0.45"
          />
        </svg>
      );

    case "celana":
      return (
        <svg
          viewBox="0 0 240 280"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
          className={className}
        >
          {/* Tailored straight-leg trousers */}
          <path
            d="M 68 38 L 172 38 L 180 244 L 132 244 L 120 118 L 108 244 L 60 244 Z"
            stroke="currentColor"
            strokeWidth="1.2"
            strokeOpacity="0.78"
          />
          {/* Waistband */}
          <line
            x1="68"
            y1="52"
            x2="172"
            y2="52"
            stroke="currentColor"
            strokeWidth="1"
            strokeOpacity="0.55"
          />
          {/* Front fly & pleats */}
          <line
            x1="120"
            y1="52"
            x2="120"
            y2="102"
            stroke="currentColor"
            strokeWidth="1"
            strokeOpacity="0.5"
          />
          <line
            x1="92"
            y1="52"
            x2="84"
            y2="244"
            stroke="currentColor"
            strokeWidth="0.9"
            strokeOpacity="0.35"
          />
          <line
            x1="148"
            y1="52"
            x2="156"
            y2="244"
            stroke="currentColor"
            strokeWidth="0.9"
            strokeOpacity="0.35"
          />
          {/* Clean straight hems */}
          <line
            x1="61"
            y1="234"
            x2="109"
            y2="234"
            stroke="currentColor"
            strokeWidth="0.9"
            strokeOpacity="0.45"
          />
          <line
            x1="131"
            y1="234"
            x2="179"
            y2="234"
            stroke="currentColor"
            strokeWidth="0.9"
            strokeOpacity="0.45"
          />
        </svg>
      );

    case "overshirt":
      return (
        <svg
          viewBox="0 0 240 280"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
          className={className}
        >
          {/* Structured boxy overshirt */}
          <path
            d="M 92 42 Q 120 52 148 42 L 194 62 L 208 174 L 180 178 L 170 104 L 172 232 L 68 232 L 70 104 L 60 178 L 32 174 L 46 62 Z"
            stroke="currentColor"
            strokeWidth="1.2"
            strokeOpacity="0.78"
          />
          {/* Spread collar & placket */}
          <path
            d="M 92 42 L 102 68 L 120 56 L 138 68 L 148 42"
            stroke="currentColor"
            strokeWidth="1.1"
            strokeOpacity="0.78"
          />
          <line
            x1="115"
            y1="56"
            x2="115"
            y2="232"
            stroke="currentColor"
            strokeWidth="0.9"
            strokeOpacity="0.4"
          />
          <line
            x1="125"
            y1="56"
            x2="125"
            y2="232"
            stroke="currentColor"
            strokeWidth="0.9"
            strokeOpacity="0.4"
          />
          {/* Twin architectural chest pockets */}
          <rect
            x="80"
            y="100"
            width="26"
            height="32"
            stroke="currentColor"
            strokeWidth="1"
            strokeOpacity="0.55"
          />
          <rect
            x="134"
            y="100"
            width="26"
            height="32"
            stroke="currentColor"
            strokeWidth="1"
            strokeOpacity="0.55"
          />
        </svg>
      );

    case "fabric":
      return (
        <svg
          viewBox="0 0 160 160"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
          className={className}
        >
          <defs>
            <pattern
              id="sovlo-twill-weave"
              width="12"
              height="12"
              patternUnits="userSpaceOnUse"
            >
              <line
                x1="0"
                y1="6"
                x2="12"
                y2="6"
                stroke="currentColor"
                strokeWidth="0.75"
                strokeOpacity="0.14"
              />
              <line
                x1="6"
                y1="0"
                x2="6"
                y2="12"
                stroke="currentColor"
                strokeWidth="0.75"
                strokeOpacity="0.14"
              />
              <line
                x1="0"
                y1="12"
                x2="12"
                y2="0"
                stroke="currentColor"
                strokeWidth="0.6"
                strokeOpacity="0.08"
              />
            </pattern>
          </defs>
          <rect width="160" height="160" fill="url(#sovlo-twill-weave)" />
        </svg>
      );
  }
}
