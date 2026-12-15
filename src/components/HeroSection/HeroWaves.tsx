/**
 * Hero background as pure vector code (no raster image).
 *
 * Rebuilt from the "Elegant Burgundy Glow Waves" artwork with paths,
 * gradients and blurs. The viewBox is 1024×512 (2:1); the parent anchors
 * the box to the bottom of the hero.
 */

/** Bright rose line sweeping down from the left edge */
const LEFT_LINE =
  "M0.0 177.7C5.3 179.7 21.3 185.3 32.0 189.9C42.7 194.5 53.3 199.6 64.0 205.1C74.7 210.6 85.3 216.8 96.0 223.2C106.7 229.5 117.3 236.4 128.0 243.2C138.7 249.9 149.3 257.1 160.0 263.7C170.7 270.3 181.3 276.8 192.0 283.0C202.7 289.2 213.3 295.3 224.0 300.9C234.7 306.5 245.3 311.6 256.0 316.5C266.7 321.4 277.3 325.9 288.0 330.0C298.7 334.1 309.3 337.7 320.0 340.9C330.7 344.1 341.3 346.9 352.0 349.4C362.7 351.9 373.3 354.1 384.0 355.7C394.7 357.3 405.3 358.1 416.0 358.9C426.7 359.7 437.3 360.2 448.0 360.6C458.7 361.0 474.7 361.3 480.0 361.4";

/** Upper edge of the soft red fold above the left line */
const FOLD_EDGE =
  "M0.0 22.0C2.7 24.4 10.7 31.1 16.0 36.1C21.3 41.1 26.7 46.6 32.0 52.2C37.3 57.8 42.7 63.8 48.0 69.9C53.3 76.0 58.7 82.2 64.0 88.7C69.3 95.2 74.7 102.1 80.0 109.1C85.3 116.1 90.7 123.4 96.0 130.7C101.3 138.0 106.7 145.5 112.0 153.0C117.3 160.5 122.7 168.1 128.0 175.6C133.3 183.1 138.7 190.7 144.0 198.0C149.3 205.3 154.7 212.4 160.0 219.2C165.3 226.0 170.7 232.7 176.0 238.9C181.3 245.1 186.7 250.8 192.0 256.3C197.3 261.9 202.7 267.2 208.0 272.2C213.3 277.2 216.0 280.1 224.0 286.5C232.0 292.9 245.3 303.2 256.0 310.5C266.7 317.8 282.7 326.8 288.0 330.0";

/** Main right line rising to the right edge */
const RIGHT_MAIN_LINE =
  "M527.0 402.1C529.7 401.8 537.7 401.2 543.0 400.5C548.3 399.8 551.0 399.6 559.0 397.9C567.0 396.2 580.3 393.3 591.0 390.2C601.7 387.1 612.3 383.2 623.0 379.2C633.7 375.2 644.3 370.8 655.0 366.0C665.7 361.2 676.3 355.6 687.0 350.2C697.7 344.8 708.3 338.9 719.0 333.3C729.7 327.7 740.3 321.8 751.0 316.3C761.7 310.9 772.3 305.6 783.0 300.6C793.7 295.7 804.3 290.9 815.0 286.6C825.7 282.3 836.3 278.4 847.0 275.0C857.7 271.6 868.3 268.6 879.0 266.3C889.7 264.0 900.3 262.2 911.0 261.0C921.7 259.8 932.3 259.0 943.0 259.0C953.7 259.0 964.3 259.8 975.0 261.1C985.7 262.4 999.0 265.2 1007.0 266.7C1015.0 268.2 1020.3 269.6 1023.0 270.2";

/** Fainter second line under the right main line */
const RIGHT_SECOND_LINE =
  "M560.0 398.5C566.7 396.9 586.7 392.7 600.0 389.0C613.3 385.3 628.0 380.2 640.0 376.5C652.0 372.8 661.3 370.3 672.0 367.0C682.7 363.7 693.3 359.9 704.0 356.7C714.7 353.5 725.3 350.5 736.0 347.9C746.7 345.3 757.3 342.8 768.0 341.0C778.7 339.2 789.3 337.9 800.0 337.1C810.7 336.3 821.3 336.1 832.0 336.4C842.7 336.7 853.3 337.6 864.0 339.1C874.7 340.6 885.3 343.0 896.0 345.5C906.7 348.0 917.3 351.0 928.0 353.9C938.7 356.8 949.3 360.1 960.0 362.8C970.7 365.5 981.3 368.0 992.0 370.0C1002.7 372.0 1018.7 374.2 1024.0 375.0";

/** Sky region above the combined ridge (left line → valley → right line) */
const ABOVE_RIDGE =
  "M0.0 177.7C5.3 179.7 21.3 185.3 32.0 189.9C42.7 194.5 53.3 199.6 64.0 205.1C74.7 210.6 85.3 216.8 96.0 223.2C106.7 229.5 117.3 236.4 128.0 243.2C138.7 249.9 149.3 257.1 160.0 263.7C170.7 270.3 181.3 276.8 192.0 283.0C202.7 289.2 213.3 295.3 224.0 300.9C234.7 306.5 245.3 311.6 256.0 316.5C266.7 321.4 277.3 325.9 288.0 330.0C298.7 334.1 309.3 337.7 320.0 340.9C330.7 344.1 341.3 346.9 352.0 349.4C362.7 351.9 373.3 354.1 384.0 355.7C394.7 357.3 405.3 357.2 416.0 358.9C426.7 360.6 436.0 361.5 448.0 366.0C460.0 370.5 476.0 380.4 488.0 386.0C500.0 391.6 510.8 397.1 520.0 399.5C529.2 401.9 536.5 400.8 543.0 400.5C549.5 400.2 551.0 399.6 559.0 397.9C567.0 396.2 580.3 393.3 591.0 390.2C601.7 387.1 612.3 383.2 623.0 379.2C633.7 375.2 644.3 370.8 655.0 366.0C665.7 361.2 676.3 355.6 687.0 350.2C697.7 344.8 708.3 338.9 719.0 333.3C729.7 327.7 740.3 321.8 751.0 316.3C761.7 310.9 772.3 305.6 783.0 300.6C793.7 295.7 804.3 290.9 815.0 286.6C825.7 282.3 836.3 278.4 847.0 275.0C857.7 271.6 868.3 268.6 879.0 266.3C889.7 264.0 900.3 262.2 911.0 261.0C921.7 259.8 932.3 259.0 943.0 259.0C953.7 259.0 964.3 259.8 975.0 261.1C985.7 262.4 999.0 265.2 1007.0 266.7C1015.0 268.2 1020.3 269.6 1023.0 270.2L1024 0L0 0Z";

/** Dark hill region below the combined ridge */
const BELOW_RIDGE =
  "M0.0 177.7C5.3 179.7 21.3 185.3 32.0 189.9C42.7 194.5 53.3 199.6 64.0 205.1C74.7 210.6 85.3 216.8 96.0 223.2C106.7 229.5 117.3 236.4 128.0 243.2C138.7 249.9 149.3 257.1 160.0 263.7C170.7 270.3 181.3 276.8 192.0 283.0C202.7 289.2 213.3 295.3 224.0 300.9C234.7 306.5 245.3 311.6 256.0 316.5C266.7 321.4 277.3 325.9 288.0 330.0C298.7 334.1 309.3 337.7 320.0 340.9C330.7 344.1 341.3 346.9 352.0 349.4C362.7 351.9 373.3 354.1 384.0 355.7C394.7 357.3 405.3 357.2 416.0 358.9C426.7 360.6 436.0 361.5 448.0 366.0C460.0 370.5 476.0 380.4 488.0 386.0C500.0 391.6 510.8 397.1 520.0 399.5C529.2 401.9 536.5 400.8 543.0 400.5C549.5 400.2 551.0 399.6 559.0 397.9C567.0 396.2 580.3 393.3 591.0 390.2C601.7 387.1 612.3 383.2 623.0 379.2C633.7 375.2 644.3 370.8 655.0 366.0C665.7 361.2 676.3 355.6 687.0 350.2C697.7 344.8 708.3 338.9 719.0 333.3C729.7 327.7 740.3 321.8 751.0 316.3C761.7 310.9 772.3 305.6 783.0 300.6C793.7 295.7 804.3 290.9 815.0 286.6C825.7 282.3 836.3 278.4 847.0 275.0C857.7 271.6 868.3 268.6 879.0 266.3C889.7 264.0 900.3 262.2 911.0 261.0C921.7 259.8 932.3 259.0 943.0 259.0C953.7 259.0 964.3 259.8 975.0 261.1C985.7 262.4 999.0 265.2 1007.0 266.7C1015.0 268.2 1020.3 269.6 1023.0 270.2L1024 512L0 512Z";

/** Dark hill region below the second right line */
const BELOW_SECOND_LINE =
  "M560.0 398.5C566.7 396.9 586.7 392.7 600.0 389.0C613.3 385.3 628.0 380.2 640.0 376.5C652.0 372.8 661.3 370.3 672.0 367.0C682.7 363.7 693.3 359.9 704.0 356.7C714.7 353.5 725.3 350.5 736.0 347.9C746.7 345.3 757.3 342.8 768.0 341.0C778.7 339.2 789.3 337.9 800.0 337.1C810.7 336.3 821.3 336.1 832.0 336.4C842.7 336.7 853.3 337.6 864.0 339.1C874.7 340.6 885.3 343.0 896.0 345.5C906.7 348.0 917.3 351.0 928.0 353.9C938.7 356.8 949.3 360.1 960.0 362.8C970.7 365.5 981.3 368.0 992.0 370.0C1002.7 372.0 1018.7 374.2 1024.0 375.0L1024 512L520 512Z";

/** Left fold: region between FOLD_EDGE and LEFT_LINE */
const FOLD_SHAPE =
  "M0.0 22.0C2.7 24.4 10.7 31.1 16.0 36.1C21.3 41.1 26.7 46.6 32.0 52.2C37.3 57.8 42.7 63.8 48.0 69.9C53.3 76.0 58.7 82.2 64.0 88.7C69.3 95.2 74.7 102.1 80.0 109.1C85.3 116.1 90.7 123.4 96.0 130.7C101.3 138.0 106.7 145.5 112.0 153.0C117.3 160.5 122.7 168.1 128.0 175.6C133.3 183.1 138.7 190.7 144.0 198.0C149.3 205.3 154.7 212.4 160.0 219.2C165.3 226.0 170.7 232.7 176.0 238.9C181.3 245.1 186.7 250.8 192.0 256.3C197.3 261.9 202.7 267.2 208.0 272.2C213.3 277.2 216.0 280.1 224.0 286.5C232.0 292.9 245.3 303.2 256.0 310.5C266.7 317.8 282.7 326.8 288.0 330.0L288.0 330.0C282.7 327.8 266.7 321.4 256.0 316.5C245.3 311.6 234.7 306.5 224.0 300.9C213.3 295.3 202.7 289.2 192.0 283.0C181.3 276.8 170.7 270.3 160.0 263.7C149.3 257.1 138.7 249.9 128.0 243.2C117.3 236.4 106.7 229.5 96.0 223.2C85.3 216.8 74.7 210.6 64.0 205.1C53.3 199.6 42.7 194.5 32.0 189.9C21.3 185.3 5.3 179.7 0.0 177.7Z";

/** Band between the two right lines */
const BAND_SHAPE =
  "M527.0 402.1C529.7 401.8 537.7 401.2 543.0 400.5C548.3 399.8 551.0 399.6 559.0 397.9C567.0 396.2 580.3 393.3 591.0 390.2C601.7 387.1 612.3 383.2 623.0 379.2C633.7 375.2 644.3 370.8 655.0 366.0C665.7 361.2 676.3 355.6 687.0 350.2C697.7 344.8 708.3 338.9 719.0 333.3C729.7 327.7 740.3 321.8 751.0 316.3C761.7 310.9 772.3 305.6 783.0 300.6C793.7 295.7 804.3 290.9 815.0 286.6C825.7 282.3 836.3 278.4 847.0 275.0C857.7 271.6 868.3 268.6 879.0 266.3C889.7 264.0 900.3 262.2 911.0 261.0C921.7 259.8 932.3 259.0 943.0 259.0C953.7 259.0 964.3 259.8 975.0 261.1C985.7 262.4 999.0 265.2 1007.0 266.7C1015.0 268.2 1020.3 269.6 1023.0 270.2L1024.0 375.0C1018.7 374.2 1002.7 372.0 992.0 370.0C981.3 368.0 970.7 365.5 960.0 362.8C949.3 360.1 938.7 356.8 928.0 353.9C917.3 351.0 906.7 348.0 896.0 345.5C885.3 343.0 874.7 340.6 864.0 339.1C853.3 337.6 842.7 336.7 832.0 336.4C821.3 336.1 810.7 336.3 800.0 337.1C789.3 337.9 778.7 339.2 768.0 341.0C757.3 342.8 746.7 345.3 736.0 347.9C725.3 350.5 714.7 353.5 704.0 356.7C693.3 359.9 682.7 363.7 672.0 367.0C661.3 370.3 652.0 372.8 640.0 376.5C628.0 380.2 613.3 385.3 600.0 389.0C586.7 392.7 566.7 396.9 560.0 398.5Z";

export function HeroWaves({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 1024 512"
      preserveAspectRatio="xMidYMax slice"
      aria-hidden="true"
      className={className}
    >
      <defs>
        <filter
          id="hw-bF"
          x="-40%"
          y="-40%"
          width="180%"
          height="180%"
        >
          <feGaussianBlur stdDeviation="125" />
        </filter>
        <filter
          id="hw-bL"
          x="-5%"
          y="-40%"
          width="110%"
          height="180%"
        >
          <feGaussianBlur stdDeviation="1.6" />
        </filter>
        <clipPath id="hw-cBelowL">
          <path d={BELOW_RIDGE} />
        </clipPath>
        <clipPath id="hw-cBelowRM">
          <path d={BELOW_RIDGE} />
        </clipPath>
        <clipPath id="hw-cBelowRS">
          <path d={BELOW_SECOND_LINE} />
        </clipPath>
        <clipPath id="hw-cAboveRM">
          <path d={ABOVE_RIDGE} />
        </clipPath>
        <linearGradient
          id="hw-mSg"
          gradientUnits="userSpaceOnUse"
          x1="540"
          y1="0"
          x2="640"
          y2="0"
        >
          <stop offset="0" stopColor="#000" />
          <stop offset="1" stopColor="#fff" />
        </linearGradient>
        <mask
          id="hw-mS"
          maskUnits="userSpaceOnUse"
          x="0"
          y="0"
          width="1024"
          height="512"
        >
          <rect width="1024" height="512" fill="url(#hw-mSg)" />
        </mask>
        <filter
          id="hw-bH"
          x="-20%"
          y="-80%"
          width="140%"
          height="260%"
        >
          <feGaussianBlur stdDeviation="25.0" />
        </filter>
        <filter
          id="hw-bH2"
          x="-20%"
          y="-50%"
          width="140%"
          height="200%"
        >
          <feGaussianBlur stdDeviation="43.9453" />
        </filter>
        <linearGradient
          id="hw-gH"
          gradientUnits="userSpaceOnUse"
          x1="527"
          y1="0"
          x2="1024"
          y2="0"
        >
          <stop offset="0" stopColor="var(--color-primary-token)" stopOpacity="0" />
          <stop offset=".32" stopColor="var(--color-primary-token)" stopOpacity="0" />
          <stop offset=".48" stopColor="var(--color-primary-token)" stopOpacity=".28" />
          <stop offset=".66" stopColor="var(--color-primary-token)" stopOpacity=".75" />
          <stop offset=".82" stopColor="var(--color-primary-token)" stopOpacity="1" />
          <stop offset="1" stopColor="var(--color-primary-token)" stopOpacity=".28" />
        </linearGradient>
        <filter
          id="hw-bHL"
          x="-20%"
          y="-80%"
          width="140%"
          height="260%"
        >
          <feGaussianBlur stdDeviation="85.4492" />
        </filter>
        <linearGradient
          id="hw-gHL"
          gradientUnits="userSpaceOnUse"
          x1="0"
          y1="0"
          x2="540"
          y2="0"
        >
          <stop offset="0" stopColor="var(--color-primary-token)" stopOpacity=".22" />
          <stop offset=".16" stopColor="var(--color-primary-token)" stopOpacity=".7" />
          <stop offset=".3" stopColor="var(--color-primary-token)" stopOpacity=".75" />
          <stop offset=".42" stopColor="var(--color-primary-token)" stopOpacity=".28" />
          <stop offset=".55" stopColor="var(--color-primary-token)" stopOpacity=".06" />
          <stop offset=".7" stopColor="var(--color-primary-token)" stopOpacity="0" />
          <stop offset="1" stopColor="var(--color-primary-token)" stopOpacity="0" />
        </linearGradient>
        <clipPath id="hw-cBand">
          <path d={BAND_SHAPE} />
        </clipPath>
        <radialGradient
          id="hw-gR"
          gradientUnits="userSpaceOnUse"
          cx="905"
          cy="280"
          r="1"
          gradientTransform="translate(905 280) scale(396.0 244.8) translate(-905 -280)"
        >
          <stop offset="0" stopColor="var(--color-primary-token)" stopOpacity="0.375" />
          <stop offset="0.5625" stopColor="var(--color-primary-token)" stopOpacity="0.084" />
          <stop offset="1" stopColor="var(--color-primary-token)" stopOpacity="0" />
        </radialGradient>
        <radialGradient
          id="hw-gL"
          gradientUnits="userSpaceOnUse"
          cx="290"
          cy="280"
          r="1"
          gradientTransform="translate(290 280) scale(466.56 172.8) translate(-290 -280)"
        >
          <stop offset="0" stopColor="var(--color-primary-token)" stopOpacity="0.2" />
          <stop offset="0.5" stopColor="var(--color-primary-token)" stopOpacity="0.100" />
          <stop offset="1" stopColor="var(--color-primary-token)" stopOpacity="0" />
        </radialGradient>
        <radialGradient
          id="hw-gV"
          gradientUnits="userSpaceOnUse"
          cx="730"
          cy="370"
          r="1"
          gradientTransform="translate(730 370) scale(316.8 215.6544) translate(-730 -370)"
        >
          <stop offset="0" stopColor="var(--color-primary-token)" stopOpacity="0.1875" />
          <stop offset="0.5" stopColor="var(--color-primary-token)" stopOpacity="0.094" />
          <stop offset="1" stopColor="var(--color-primary-token)" stopOpacity="0" />
        </radialGradient>
        <radialGradient
          id="hw-gB"
          gradientUnits="userSpaceOnUse"
          cx="750"
          cy="305"
          r="1"
          gradientTransform="translate(750 305) scale(312.0 149.2992) translate(-750 -305)"
        >
          <stop offset="0" stopColor="var(--color-primary-token)" stopOpacity="0.2" />
          <stop offset="0.5" stopColor="var(--color-primary-token)" stopOpacity="0.100" />
          <stop offset="1" stopColor="var(--color-primary-token)" stopOpacity="0" />
        </radialGradient>
        <radialGradient
          id="hw-gM"
          gradientUnits="userSpaceOnUse"
          cx="590"
          cy="345"
          r="1"
          gradientTransform="translate(590 345) scale(152.0 80.64) translate(-590 -345)"
        >
          <stop offset="0" stopColor="var(--color-primary-token)" stopOpacity="0.03" />
          <stop offset="0.5" stopColor="var(--color-primary-token)" stopOpacity="0.01" />
          <stop offset="1" stopColor="var(--color-primary-token)" stopOpacity="0" />
        </radialGradient>
        <radialGradient
          id="hw-gS"
          gradientUnits="userSpaceOnUse"
          cx="670"
          cy="380"
          r="1"
          gradientTransform="translate(670 380) scale(396.0 130) translate(-670 -380)"
        >
          <stop offset="0" stopColor="var(--color-primary-token)" stopOpacity="0.125" />
          <stop offset="0.5" stopColor="var(--color-primary-token)" stopOpacity="0.062" />
          <stop offset="1" stopColor="var(--color-primary-token)" stopOpacity="0" />
        </radialGradient>
        <linearGradient
          id="hw-gFold"
          gradientUnits="userSpaceOnUse"
          x1="0"
          y1="40"
          x2="190"
          y2="270"
        >
          <stop offset="0" stopColor="var(--color-primary-token)" stopOpacity="0.0365" />
          <stop offset="1" stopColor="var(--color-primary-token)" stopOpacity="0.2636" />
        </linearGradient>
        <linearGradient
          id="hw-lL"
          gradientUnits="userSpaceOnUse"
          x1="0"
          y1="0"
          x2="480"
          y2="0"
        >
          <stop offset="0" stopColor="var(--color-primary-token)" stopOpacity="0.82" />
          <stop offset="0.1" stopColor="var(--color-primary-token)" stopOpacity="0.96" />
          <stop offset="0.28" stopColor="var(--color-primary-token)" stopOpacity="0.88" />
          <stop offset="0.4" stopColor="var(--color-primary-token)" stopOpacity="0.4" />
          <stop offset="0.52" stopColor="var(--color-primary-token)" stopOpacity="0.1" />
          <stop offset="0.64" stopColor="var(--color-primary-token)" stopOpacity="0" />
          <stop offset="1" stopColor="var(--color-primary-token)" stopOpacity="0" />
        </linearGradient>
        <linearGradient
          id="hw-lRM"
          gradientUnits="userSpaceOnUse"
          x1="527"
          y1="0"
          x2="1024"
          y2="0"
        >
          <stop offset="0" stopColor="var(--color-primary-token)" stopOpacity="0" />
          <stop offset="0.28" stopColor="var(--color-primary-token)" stopOpacity="0" />
          <stop offset="0.4" stopColor="var(--color-primary-token)" stopOpacity="0.1" />
          <stop offset="0.52" stopColor="var(--color-primary-token)" stopOpacity="0.35" />
          <stop offset="0.66" stopColor="var(--color-primary-token)" stopOpacity="0.7" />
          <stop offset="0.8" stopColor="var(--color-primary-token)" stopOpacity="0.95" />
          <stop offset="0.9" stopColor="var(--color-primary-token)" stopOpacity="1" />
          <stop offset="0.96" stopColor="var(--color-primary-token)" stopOpacity="0.7" />
          <stop offset="1" stopColor="var(--color-primary-token)" stopOpacity="0.45" />
        </linearGradient>
        <linearGradient
          id="hw-lRS"
          gradientUnits="userSpaceOnUse"
          x1="560"
          y1="0"
          x2="1024"
          y2="0"
        >
          <stop offset="0" stopColor="var(--color-primary-token)" stopOpacity="0" />
          <stop offset="0.3" stopColor="var(--color-primary-token)" stopOpacity="0" />
          <stop offset="0.42" stopColor="var(--color-primary-token)" stopOpacity="0.1" />
          <stop offset="0.55" stopColor="var(--color-primary-token)" stopOpacity="0.28" />
          <stop offset="0.66" stopColor="var(--color-primary-token)" stopOpacity="0.42" />
          <stop offset="0.78" stopColor="var(--color-primary-token)" stopOpacity="0.28" />
          <stop offset="0.9" stopColor="var(--color-primary-token)" stopOpacity="0.1" />
          <stop offset="1" stopColor="var(--color-primary-token)" stopOpacity="0" />
        </linearGradient>
        {/* Soft gap so ridge strokes dissolve through the hero center */}
        <linearGradient
          id="hw-mCenterG"
          gradientUnits="userSpaceOnUse"
          x1="0"
          y1="0"
          x2="1024"
          y2="0"
        >
          <stop offset="0" stopColor="#fff" />
          <stop offset="0.26" stopColor="#fff" />
          <stop offset="0.36" stopColor="#888" />
          <stop offset="0.44" stopColor="#000" />
          <stop offset="0.56" stopColor="#000" />
          <stop offset="0.64" stopColor="#888" />
          <stop offset="0.74" stopColor="#fff" />
          <stop offset="1" stopColor="#fff" />
        </linearGradient>
        <mask
          id="hw-mCenter"
          maskUnits="userSpaceOnUse"
          x="0"
          y="0"
          width="1024"
          height="512"
        >
          <rect width="1024" height="512" fill="url(#hw-mCenterG)" />
        </mask>
      </defs>
      <rect width="1024" height="512" fill="#0F0A10" />
      {/* SKY: outer haze of the left fold, big right glow */}
      <path d={FOLD_SHAPE} fill="var(--color-primary-token)" fillOpacity="0.4806" filter="url(#hw-bF)" />
      <g clipPath="url(#hw-cAboveRM)">
        <rect
          x="400"
          y="0"
          width="624"
          height="450"
          fill="url(#hw-gR)"
        />
      </g>
      <g mask="url(#hw-mCenter)">
        <g clipPath="url(#hw-cAboveRM)">
          <path
            d={RIGHT_MAIN_LINE}
            fill="none"
            stroke="url(#hw-gH)"
            strokeWidth="50.0"
            opacity="0.2625"
            filter="url(#hw-bH)"
          />
        </g>
        <path
          d={FOLD_EDGE}
          fill="none"
          stroke="var(--color-primary-token)"
          strokeWidth="35.1562"
          opacity="0.0534"
          filter="url(#hw-bH2)"
        />
        <g clipPath="url(#hw-cAboveRM)">
          <path
            d={LEFT_LINE}
            fill="none"
            stroke="url(#hw-gHL)"
            strokeWidth="117.1875"
            opacity="0.2812"
            filter="url(#hw-bHL)"
          />
        </g>
      </g>
      {/* LEFT fold */}
      <path d={FOLD_SHAPE} fill="url(#hw-gFold)" />
      {/* LEFT hill */}
      <g clipPath="url(#hw-cBelowL)">
        <rect
          x="0"
          y="150"
          width="1024"
          height="362"
          fill="#0F0A10"
        />
        <rect
          x="0"
          y="150"
          width="1024"
          height="362"
          fill="url(#hw-gL)"
        />
        <rect
          x="0"
          y="250"
          width="1024"
          height="262"
          fill="url(#hw-gV)"
        />
      </g>
      <g clipPath="url(#hw-cBand)">
        <rect
          x="500"
          y="250"
          width="524"
          height="200"
          fill="url(#hw-gB)"
        />
      </g>
      <g clipPath="url(#hw-cBelowRS)" mask="url(#hw-mS)">
        <rect
          x="500"
          y="250"
          width="524"
          height="262"
          fill="#0F0A10"
        />
        <rect
          x="500"
          y="250"
          width="524"
          height="262"
          fill="url(#hw-gS)"
        />
      </g>
      <rect
        x="250"
        y="250"
        width="500"
        height="220"
        fill="url(#hw-gM)"
      />
      {/* lines — masked so they dissolve through the center */}
      <g mask="url(#hw-mCenter)">
        <path
          d={LEFT_LINE}
          fill="none"
          stroke="url(#hw-lL)"
          strokeWidth="2.4"
          opacity="0.2109"
          filter="url(#hw-bL)"
        />
        <path
          d={RIGHT_MAIN_LINE}
          fill="none"
          stroke="url(#hw-lRM)"
          strokeWidth="2.4"
          opacity="0.2109"
          filter="url(#hw-bL)"
        />
        <path d={LEFT_LINE} fill="none" stroke="url(#hw-lL)" strokeWidth="1.4" />
        <path d={RIGHT_MAIN_LINE} fill="none" stroke="url(#hw-lRM)" strokeWidth="1.4" />
        <path d={RIGHT_SECOND_LINE} fill="none" stroke="url(#hw-lRS)" strokeWidth="1.2" />
      </g>
    </svg>
  );
}
