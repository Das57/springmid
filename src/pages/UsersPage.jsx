import { useContext, useState } from "react";
import { UserContext } from "../context/UserContext";
import { UserCard } from "../components/UserCard/UserCard";
import { UserForm } from "../components/UserForm/UserForm";
import { useDebounce } from "../hooks/useDebounce";

export const UsersPage = () => {
  const { users, loading, error } = useContext(UserContext);
  const [search, setSearch] = useState("");
  const debouncedSearch = useDebounce(search, 500);

  const filtered = users.filter((u) =>
    (u.firstName + " " + u.lastName).toLowerCase().includes(debouncedSearch.toLowerCase())
  );

  if (loading) return <p>Загрузка...</p>;
  if (error) return <p>Ошибка: {error}</p>;
  if (!users.length) return <p>Нет пользователей</p>;

  return (
    <div className="users-page">
      <UserForm />
      <input
        type="text"
        placeholder="Поиск по имени..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      {filtered.length > 0 ? (
        filtered.map((user) => <UserCard key={user.id} user={user} />)
      ) : (
        <p>Пользователи не найдены</p>
      )}
    </div>
  );
};
