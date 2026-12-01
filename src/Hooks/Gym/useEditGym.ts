import { useState } from "react";
import { GymApi, type GymDTO, type CreateUpdateGymDTO } from "../../API/Gym/GymApi";
import { showSuccess, showError } from "../../Helpers/Alerts";
import { CloudinaryApi } from "../../Helpers/Cloudinary/Cloudinary";

export const useEditGym = (onSuccess?: () => void) => {
    const [showEditModal, setShowEditModal] = useState(false);
    const [editingGym, setEditingGym] = useState<GymDTO | null>(null);
    const [nombre, setNombre] = useState("");
    const [codigo, setCodigo] = useState("");
    const [selectedLogo, setSelectedLogo] = useState<File | null>(null);
    const [selectedFondo, setSelectedFondo] = useState<File | null>(null);
    const [removeFondo, setRemoveFondo] = useState(false);
    const [loading, setLoading] = useState(false);

    const openEditModal = (gym: GymDTO) => {
        setEditingGym(gym);
        setNombre(gym.nombre);
        setCodigo(gym.codigoAcceso);
        setSelectedLogo(null);
        setSelectedFondo(null);
        setRemoveFondo(false);
        setShowEditModal(true);
    };

    const closeEditModal = () => {
        setShowEditModal(false);
        setEditingGym(null);
        setNombre("");
        setCodigo("");
        setSelectedLogo(null);
        setSelectedFondo(null);
        setRemoveFondo(false);
    };

    const handleLogoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            setSelectedLogo(e.target.files[0]);
        }
    };

    const handleFondoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            setSelectedFondo(e.target.files[0]);
            setRemoveFondo(false);
        } else {
            setSelectedFondo(null);
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!editingGym) return;

        if (!nombre.trim() || !codigo.trim()) return showError("Campos obligatorios.");

        setLoading(true);
        const previousLogoUrl = editingGym.logoUrl || "";
        const previousFondoUrl = editingGym.fondoInicioCelularUrl || "";
        let uploadedNewLogoUrl: string | null = null;
        let uploadedNewFondoUrl: string | null = null;

        try {
            let logoUrl = previousLogoUrl;

            // 1. Subir nuevo logo si existe
            if (selectedLogo) {
                uploadedNewLogoUrl = await CloudinaryApi.upload(selectedLogo, 'logos');
                logoUrl = uploadedNewLogoUrl;
            }

            let fondoInicioCelularUrl: string | null = previousFondoUrl || null;

            // 2. Resolver cambio o eliminación del fondo de inicio
            if (removeFondo) {
                fondoInicioCelularUrl = null;
            } else if (selectedFondo) {
                uploadedNewFondoUrl = await CloudinaryApi.upload(
                    selectedFondo,
                    'fondoInicioCelular',
                    `FondoInicioCelular/${nombre.trim()}`
                );
                fondoInicioCelularUrl = uploadedNewFondoUrl;
            }

            const updateData: CreateUpdateGymDTO = {
                nombre: nombre.trim(),
                codigoAcceso: codigo.trim().toUpperCase(),
                logoUrl,
                fondoInicioCelularUrl
            };

            // 3. Guardar cambios en DB antes de borrar los archivos anteriores
            await GymApi.update(editingGym.id, updateData);

            // 4. Eliminar automáticamente de Cloudinary el logo/fondo anterior
            if (selectedLogo && previousLogoUrl && previousLogoUrl !== logoUrl) {
                await CloudinaryApi.delete(previousLogoUrl, 'image');
            }

            if ((removeFondo || selectedFondo) && previousFondoUrl && previousFondoUrl !== fondoInicioCelularUrl) {
                await CloudinaryApi.delete(previousFondoUrl, 'image');
            }

            showSuccess("Gimnasio actualizado correctamente.");
            closeEditModal();
            onSuccess?.(); // Recargar lista
        } catch (error: any) {
            // Si falló el guardado en DB, limpiamos cualquier imagen nueva que ya se haya subido
            if (uploadedNewLogoUrl) {
                await CloudinaryApi.delete(uploadedNewLogoUrl, 'image');
            }
            if (uploadedNewFondoUrl) {
                await CloudinaryApi.delete(uploadedNewFondoUrl, 'image');
            }
            const msg = error.response?.data?.error || error.message || "Error al actualizar gimnasio";
            showError(msg);
        } finally {
            setLoading(false);
        }
    };

    return {
        showEditModal,
        editingGym,
        nombre, setNombre,
        codigo, setCodigo,
        selectedLogo, handleLogoChange,
        selectedFondo, handleFondoChange,
        removeFondo, setRemoveFondo,
        loading,
        openEditModal,
        closeEditModal,
        handleSubmit
    };
};