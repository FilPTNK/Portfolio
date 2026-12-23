const paths = {
  sigma: "M18 7V4H6l6 8-6 8h12v-3",
  network: "M12 7.5V11M12 11l-5 5M12 11l5 5M12 7.5a2.25 2.25 0 1 0 0-4.5 2.25 2.25 0 0 0 0 4.5ZM5.5 20.5a2.25 2.25 0 1 0 0-4.5 2.25 2.25 0 0 0 0 4.5ZM18.5 20.5a2.25 2.25 0 1 0 0-4.5 2.25 2.25 0 0 0 0 4.5Z",
  guitar: "M20.5 3.5l-8 8M18.5 2.5l3 3M12.9 8.4c-1.500-1.300-3.600-1-4.600.300-.600.800-.800 1.900-1.900 2.300-3 .700-4.600 4-2.600 7.200 1 1.600 2.900 2.500 4.700 2.100 2.300-.500 2.800-2.300 3.300-3.700.400-1.100 1.600-1.300 2.400-1.900 1.500-1.100 1.600-3.200.500-4.500M9.500 16a1.400 1.400 0 1 0 0-2.800 1.400 1.400 0 0 0 0 2.800Z",
  mail: "M3.500 6h17v12.500h-17zM4 6.500l8 6.500 8-6.500",
  code: "M8.500 7l-5 5 5 5M15.500 7l5 5-5 5",
  file: "M6 3h8l4.500 4.500V21H6zM13.500 3.500V8H18M9 12.500h6M9 16h6",
  external: "M10 5H5v14h14v-5M14 4h6v6M20 4l-9 9",
};

export type IconName = keyof typeof paths;

export function Icon({ name, size = 18 }: { name: IconName; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="shrink-0">
      <path d={paths[name]} />
    </svg>
  );
}
