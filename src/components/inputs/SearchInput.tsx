import { SearchNormal1 } from "iconsax-react";

interface SearchInputProps {
  value: string;
  onChange: (value: string) => void;
}

const SearchInput: React.FC<SearchInputProps> = ({ value, onChange }) => {
  return (
    <div className="Search-input">
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Search here..."
      />
      <div className="Search-input__icon">
        <SearchNormal1 size="24" variant="Outline" color="#024959" />
      </div>
    </div>
  );
};

export default SearchInput;
