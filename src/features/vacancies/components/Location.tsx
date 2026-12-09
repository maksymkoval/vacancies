import mapPinIcon from '../../../shared/assets/icons/map-pin.svg';

export const Location = ({ text, className }: { text: string; className?: string }) => (
  <span className={className}>
    <img
      src={mapPinIcon}
      alt=""
      width={16}
      height={16}
      className="mr-1 inline-block size-4 align-[-3px]"
    />
    {text}
  </span>
);
