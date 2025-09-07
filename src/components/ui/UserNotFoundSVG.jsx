export default function UserNotFoundSVG({
className = "w-64 h-64 text-gray-700 dark:text-gray-300",
title = "User not found",
}) {
return (
<div className={`inline-flex items-center justify-center ${className}`} aria-hidden={false}>
<svg
role="img"
aria-label={title}
viewBox="0 0 512 512"
className="w-full h-full"
xmlns="http://www.w3.org/2000/svg"
>
<title>{title}</title>
{/* Background circle */}
<circle cx="200" cy="200" r="160" className="fill-none" stroke="currentColor" strokeOpacity="0.15" strokeWidth="24" />


{/* Broken avatar (head) */}
<path
d="M200 116c-33 0-60 27-60 60s27 60 60 60 60-27 60-60"
className="fill-none"
stroke="currentColor"
strokeWidth="18"
strokeLinecap="round"
strokeLinejoin="round"
/>
{/* Broken avatar (shoulders) */}
<path
d="M120 292c22-28 50-40 80-40 30 0 58 12 80 40"
className="fill-none"
stroke="currentColor"
strokeWidth="18"
strokeLinecap="round"
strokeLinejoin="round"
/>


{/* Cross mark */}
<path
d="M148 148l104 104M252 148l-104 104"
className="fill-none"
stroke="currentColor"
strokeWidth="16"
strokeLinecap="round"
/>


{/* Magnifying glass */}
<circle cx="352" cy="352" r="72" className="fill-none" stroke="currentColor" strokeWidth="18" />
<path d="M401 401l69 69" className="fill-none" stroke="currentColor" strokeWidth="18" strokeLinecap="round" />


{/* Decorative dashed ring */}
<circle
cx="200"
cy="200"
r="128"
className="fill-none"
stroke="currentColor"
strokeOpacity="0.35"
strokeWidth="10"
strokeDasharray="8 14"
/>


{/* Sparkles */}
<g className="opacity-70">
<path d="M64 96h0" stroke="currentColor" strokeWidth="18" strokeLinecap="round" />
<path d="M336 80h0" stroke="currentColor" strokeWidth="18" strokeLinecap="round" />
<path d="M80 344h0" stroke="currentColor" strokeWidth="18" strokeLinecap="round" />
</g>


{/* Label (optional): uses currentColor; hide on very small sizes */}
<g className="hidden sm:block">
<text x="352" y="352" textAnchor="middle" dy="5.5" fontSize="22" className="fill-current" aria-hidden="true">
404
</text>
</g>
</svg>
</div>
);
}