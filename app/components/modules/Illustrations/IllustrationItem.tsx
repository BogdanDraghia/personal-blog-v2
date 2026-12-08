import type { CSSProperties } from 'react';
import type { IllustrationData } from '~/routes/illustrations';
import style from './IllustrationItem.module.css';

interface IllustrationItemProps extends IllustrationData {
  onClick: () => void;
}

const IllustrationItem = ({
  id,
  title,
  variations,
  imageWidth,
  imageHeight,
  onClick,
}: IllustrationItemProps) => {
  const ratio = imageWidth && imageHeight ? imageWidth / imageHeight : 1;

  return (
    <button
      id={`illustration-${id}`}
      type="button"
      className={style.illustrationItem}
      style={{ '--ratio': ratio } as CSSProperties}
      onClick={onClick}
    >
      <img
        src={variations.large}
        alt={title}
        width={imageWidth}
        height={imageHeight}
        loading="lazy"
      />
    </button>
  );
};

export default IllustrationItem;
