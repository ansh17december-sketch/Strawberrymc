interface MinecraftAvatarProps {
  username: string;
  hairColor?: string;
  skinColor?: string;
  eyeColor?: string;
  accentColor?: string;
  size?: number;
}

export default function MinecraftAvatar({
  username,
  hairColor = '#7f1d1d',
  skinColor = '#f5d0c5',
  eyeColor = '#0f172a',
  accentColor = '#e11d48',
  size = 56,
}: MinecraftAvatarProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      role="img"
      aria-label={`${username} Minecraft avatar`}
      className="shrink-0 rounded-lg border border-white/15 shadow-sm"
      shapeRendering="crispEdges"
    >
      {/* Background / Head Base */}
      <rect width="16" height="16" fill={skinColor} />
      {/* Festive Santa/Berry Hat Trim */}
      <rect x="0" y="0" width="16" height="3" fill={accentColor} />
      <rect x="0" y="3" width="16" height="2" fill="#f8fafc" />
      <rect x="12" y="1" width="3" height="2" fill="#f8fafc" />
      {/* Hair Sides */}
      <rect x="0" y="5" width="2" height="5" fill={hairColor} />
      <rect x="14" y="5" width="2" height="5" fill={hairColor} />
      <rect x="2" y="5" width="12" height="1" fill={hairColor} />
      {/* Eyes */}
      <rect x="3" y="8" width="2" height="2" fill="#ffffff" />
      <rect x="4" y="8" width="1" height="2" fill={eyeColor} />
      <rect x="11" y="8" width="2" height="2" fill="#ffffff" />
      <rect x="11" y="8" width="1" height="2" fill={eyeColor} />
      {/* Nose & Smile */}
      <rect x="7" y="10" width="2" height="1" fill="#e2a898" />
      <rect x="6" y="12" width="4" height="1" fill="#b45309" />
      {/* Scarf Accent */}
      <rect x="0" y="14" width="16" height="2" fill={accentColor} />
      <rect x="4" y="14" width="2" height="2" fill="#f8fafc" />
      <rect x="10" y="14" width="2" height="2" fill="#f8fafc" />
    </svg>
  );
}
