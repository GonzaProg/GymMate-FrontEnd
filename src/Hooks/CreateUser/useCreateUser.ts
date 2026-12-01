import { useState } from "react";
import { useAuthUser } from "../Auth/useAuthUser";
import { AuthApi, type CreateUserDTO } from "../../API/Auth/AuthApi";
import { showSuccess, showError } from "../../Helpers/Alerts";
import { useGymConfig } from "../../Context/GymConfigContext";
import { sanitizeAreaCode, sanitizePhoneNumber } from "../../Helpers/PhoneUtils";

export const useCreateUser = () => {

  const { isAdmin } = useAuthUser();
  const { gymCode } = useGymConfig(); // OBTENER CÓDIGO LOCAL

  // ESTADOS DEL FORMULARIO 
  const [formData, setFormData] = useState<CreateUserDTO>({
    dni: "",
    nombre: "",
    apellido: "",
    contraseña: "",
    caracteristica: "",
    telefono: "",
    gmail: "",
    fechaNacimiento: "",
    rol: "Alumno"
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => {
      if (name === "caracteristica") {
        return { ...prev, caracteristica: sanitizeAreaCode(value) };
      }
      if (name === "telefono") {
        return { ...prev, telefono: sanitizePhoneNumber(value, prev.caracteristica || "") };
      }
      return { ...prev, [name]: value };
    });
  };

  const handleSubmit = async () => {
    // Validar campos vacíos
    if (!formData.dni || !formData.contraseña || !formData.nombre) {
      return showError("Por favor completa los campos obligatorios (*)");
    }

    // Validar formato DNI
    if (!/^\d+$/.test(formData.dni)) {
      return showError("El DNI debe contener solo números.");
    }

    // Validar teléfono (opcional, pero si se completa debe tener característica y número válidos)
    const carLimpia = sanitizeAreaCode(formData.caracteristica || "");
    const telLimpio = sanitizePhoneNumber(formData.telefono || "", carLimpia);
    const tieneAlgunCampoTel = Boolean(carLimpia || telLimpio);

    if (tieneAlgunCampoTel) {
      if (!carLimpia || !telLimpio) {
        return showError("⚠️ Completa tanto la característica como el número de teléfono.");
      }
      const totalDigitos = `${carLimpia}${telLimpio}`.length;
      if (carLimpia.length < 2 || totalDigitos < 10 || totalDigitos > 13) {
        return showError("⚠️ El teléfono debe tener 10 dígitos (característica sin 0 + número sin 15). Ej: 3445 458767 o 343 4527343.");
      }
    }

    // Validar formato Gmail
    if (formData.gmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.gmail)) {
      return showError("El correo electrónico no tiene un formato válido.");
    }

    // Seguridad
    if (formData.rol === "Entrenador" && !isAdmin) {
      return showError("No tienes permisos para crear un Entrenador.");
    }

    setLoading(true);

    try {
      // INYECTAR EL CÓDIGO DEL GIMNASIO AL CREAR
      const dataToSend: CreateUserDTO = {
        ...formData,
        codigoGym: gymCode || undefined,
      };

      // No enviar fechaNacimiento si está vacío
      if (!dataToSend.fechaNacimiento) {
        delete dataToSend.fechaNacimiento;
      }

      // Enviar característica y teléfono limpios por separado si se completaron
      if (tieneAlgunCampoTel) {
        dataToSend.caracteristica = carLimpia;
        dataToSend.telefono = telLimpio;
      } else {
        delete dataToSend.caracteristica;
        delete dataToSend.telefono;
      }

      // No enviar gmail si está vacío
      if (!dataToSend.gmail) {
        delete dataToSend.gmail;
      }

      await AuthApi.createUser(dataToSend);

      await showSuccess(`Usuario ${formData.nombre} creado con éxito!`);
      window.location.reload();

    } catch (error: any) {
      const msg = error.response?.data?.error || error.message || "Error al crear usuario";
      showError("❌ Error: " + msg);
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = () => window.location.reload();

  return {
    formData,
    isAdmin,
    loading,
    handleChange,
    handleSubmit,
    handleCancel
  };
};