import { useState, useContext } from "react";
import { UserContext } from "../../context/UserContext";
import "./UserForm.css";

export const UserForm = () => {
  const { addUser } = useContext(UserContext);

  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    age: "",
    email: "",
    image: ""
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const validate = () => {
    const errs = {};
    if (!form.firstName) errs.firstName = "Введите имя";
    if (!form.lastName) errs.lastName = "Введите фамилию";
    if (!form.email.includes("@")) errs.email = "Некорректный email";
    if (!form.age || form.age <= 0) errs.age = "Возраст должен быть > 0";
    return errs;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }

    const newUser = {
      ...form,
      id: Date.now(),
      image: form.image || "https://via.placeholder.com/100"
    };

    addUser(newUser);
    setForm({ firstName: "", lastName: "", age: "", email: "", image: "" });
    setErrors({});
  };

  return (
    <form className="user-form" onSubmit={handleSubmit}>
      <input name="firstName" value={form.firstName} onChange={handleChange} placeholder="Имя" />
      {errors.firstName && <span className="error">{errors.firstName}</span>}

      <input name="lastName" value={form.lastName} onChange={handleChange} placeholder="Фамилия" />
      {errors.lastName && <span className="error">{errors.lastName}</span>}

      <input name="age" type="number" value={form.age} onChange={handleChange} placeholder="Возраст" />
      {errors.age && <span className="error">{errors.age}</span>}

      <input name="email" value={form.email} onChange={handleChange} placeholder="Email" />
      {errors.email && <span className="error">{errors.email}</span>}

      <input name="image" value={form.image} onChange={handleChange} placeholder="Ссылка на фото" />

      <button type="submit">Добавить</button>
    </form>
  );
};
