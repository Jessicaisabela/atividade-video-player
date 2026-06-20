type Props = {
  filter: string;
  setFilter: (value: string) => void;
};

export default function FilterSelector({
  filter,
  setFilter,
}: Props) {
  return (
    <div>
      <label className="block mb-2 font-bold">
        🎨 Filtro de Cor
      </label>

      <select
        value={filter}
        onChange={(e) => setFilter(e.target.value)}
        className="w-full bg-slate-800 border border-slate-600 p-3 rounded-xl"
      >
        <option value="none">Original</option>
        <option value="grayscale">Cinza</option>
        <option value="red">Vermelho</option>
        <option value="blue">Azul</option>
        <option value="green">Verde</option>
        <option value="black">Sem Cores</option>
      </select>
    </div>
  );
}