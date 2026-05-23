import { useState } from "react";
import { Star } from "lucide-react";

interface Props {
  value: number;
  onChange?: (val: number) => void;
  size?: number;
  readonly?: boolean;
}

export default function StarRating({ value, onChange, size = 20, readonly = false }: Props) {
  const [hover, setHover] = useState(0);

  return (
    <div className="flex gap-0.5">
      {[1, 2, 3, 4, 5].map((star) => (
        <button
          key={star}
          type="button"
          disabled={readonly}
          onClick={() => onChange?.(star)}
          onMouseEnter={() => !readonly && setHover(star)}
          onMouseLeave={() => !readonly && setHover(0)}
          className={`${readonly ? "cursor-default" : "cursor-pointer"} transition-transform ${!readonly && "hover:scale-110"}`}
        >
          <Star
            size={size}
            className={`transition-colors duration-150 ${
              (hover || value) >= star
                ? "fill-[#5B3FD6] text-[#5B3FD6]"
                : "fill-none text-[#d1a87a] stroke-[#d1a87a]"
            }`}
          />
        </button>
      ))}
    </div>
  );
}
