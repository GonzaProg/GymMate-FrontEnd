import { AppStyles } from "../../Styles/AppStyles";
import { Card } from "../../Components/UI/Card";
import { UsuarioApi, type AlumnoDTO } from "../../API/Usuarios/UsuarioApi";
import { Zap, FileText, Pencil, Check, X, Loader2 } from "lucide-react";
import { useState } from "react";
import { Input } from "../../Components/UI/Input";
import { FullUserPaymentHistory } from "./FullUserPaymentHistory";
import { showError } from "../../Helpers/Alerts";
import {
    formatPhoneDisplay,
    sanitizeAreaCode,
    sanitizePhoneNumber,
    splitArgentinePhone
} from "../../Helpers/PhoneUtils";

export const UserDetailView = ({ user: initialUser, onBack }: { user: AlumnoDTO, onBack: () => void }) => {
    const [user, setUser] = useState<AlumnoDTO>(initialUser);
    
    const isPlanActuallyActive = (fecha: string, activo: boolean) => activo && new Date(fecha).setHours(23, 59, 59, 999) >= new Date().getTime();
    const hasActivePlan = user.userPlans?.some(up => isPlanActuallyActive(up.fechaVencimiento, up.activo));
    const [showHistory, setShowHistory] = useState(false);

    const initialPhone = splitArgentinePhone(user.caracteristica, user.telefono);
    const [isEditing, setIsEditing] = useState(false);
    const [editCaracteristica, setEditCaracteristica] = useState(initialPhone.areaCode);
    const [editTelefono, setEditTelefono] = useState(initialPhone.phoneNumber);
    const [editGmail, setEditGmail] = useState(user.gmail || '');
    const [saving, setSaving] = useState(false);

    const handleSave = async () => {
        if (editGmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(editGmail)) {
            showError("El correo electrónico no tiene un formato válido.");
            return;
        }

        const carLimpia = sanitizeAreaCode(editCaracteristica);
        const telLimpio = sanitizePhoneNumber(editTelefono, carLimpia);
        const tieneAlgunCampoTel = Boolean(carLimpia || telLimpio);

        if (tieneAlgunCampoTel) {
            if (!carLimpia || !telLimpio) {
                showError("⚠️ Completa tanto la característica como el número de teléfono.");
                return;
            }
            const totalDigitos = `${carLimpia}${telLimpio}`.length;
            if (carLimpia.length < 2 || totalDigitos < 10 || totalDigitos > 13) {
                showError("⚠️ El teléfono debe tener 10 dígitos (característica sin 0 + número sin 15). Ej: 3445 458767 o 343 4527343.");
                return;
            }
        }

        setSaving(true);
        try {
            const res = await UsuarioApi.update(user.id, {
                nombre: user.nombre,
                apellido: user.apellido,
                dni: user.dni,
                fotoPerfil: user.fotoPerfil || '',
                caracteristica: carLimpia,
                telefono: telLimpio,
                gmail: editGmail,
                fechaNacimiento: user.fechaNacimiento
            });
            setUser({ ...user, caracteristica: res.caracteristica, telefono: res.telefono, gmail: res.gmail });
            const savedPhone = splitArgentinePhone(res.caracteristica, res.telefono);
            setEditCaracteristica(savedPhone.areaCode);
            setEditTelefono(savedPhone.phoneNumber);
            setIsEditing(false);
        } catch (error: any) {
            showError(error.response?.data?.error || "Error al actualizar datos");
        } finally {
            setSaving(false);
        }
    };

    if (showHistory) {
        return <FullUserPaymentHistory user={user} onBack={() => setShowHistory(false)} />;
    }

    return (
        <div className="w-full max-w-7xl mx-auto mt-14 animate-fade-in-up">
            <button onClick={onBack} className={`${AppStyles.btnBack} mb-8`}>← Volver a la lista</button>
            
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* PERFIL IZQUIERDA */}
                <Card className={AppStyles.glassCard.replace('p-8', 'p-4')}>
                    <div className="flex flex-col items-center">
                        <div className="w-32 h-32 rounded-full border-4 border-green-500/30 p-1 mb-4 shadow-[0_0_20px_rgba(34,197,94,0.2)]">
                            {user.fotoPerfil ? <img src={user.fotoPerfil} className="w-full h-full rounded-full object-cover" /> : <div className="w-full h-full bg-gray-800 rounded-full flex items-center justify-center text-4xl">{user.nombre[0]}</div>}
                        </div>
                        <h2 className="text-2xl font-bold text-white text-center">{user.nombre} {user.apellido}</h2>
                        <span className={`text-xs font-black tracking-tighter uppercase mb-6 mt-2 px-3 py-1 rounded-full ${
                            hasActivePlan 
                                ? 'text-green-400 bg-green-500/10' 
                                : 'text-red-400 bg-red-500/10'
                        }`}>
                            Alumno {hasActivePlan ? 'Activo' : 'Inactivo'}
                        </span>
                        
                        <div className="w-full space-y-4 border-t border-white/5 pt-6">
                            <div className="flex justify-between items-center text-sm">
                                <span className="text-gray-500">DNI</span>
                                <span className="text-white font-mono text-base">{user.dni}</span>
                            </div>
                            
                            <div className={isEditing ? "flex flex-col gap-1.5 text-sm" : "flex justify-between items-center text-sm"}>
                                <span className="text-gray-500">Teléfono</span>
                                {isEditing ? (
                                    <div>
                                        <div className="flex items-center gap-2">
                                            <span className="shrink-0 px-1.5 text-gray-400 font-medium">+54</span>
                                            <div className="w-20 shrink-0">
                                                <Input
                                                    placeholder="Caract."
                                                    type="tel"
                                                    maxLength={4}
                                                    value={editCaracteristica}
                                                    onChange={(e) => setEditCaracteristica(sanitizeAreaCode(e.target.value))}
                                                    className={`${AppStyles.inputDark} !py-1.5 !px-2 text-center text-sm`}
                                                />
                                            </div>
                                            <div className="flex-1 min-w-0">
                                                <Input
                                                    placeholder="Número"
                                                    type="tel"
                                                    maxLength={10}
                                                    value={editTelefono}
                                                    onChange={(e) => setEditTelefono(sanitizePhoneNumber(e.target.value, editCaracteristica))}
                                                    className={`${AppStyles.inputDark} !py-1.5 !px-2 text-sm`}
                                                />
                                            </div>
                                        </div>
                                        <span className="text-[11px] text-gray-400 mt-1 block">Sin 0 ni 15 (10 dígitos). Ej: 3445 458767 o 343 4527343</span>
                                    </div>
                                ) : (
                                    <span className="text-white text-base">{formatPhoneDisplay(user.caracteristica, user.telefono) || '-'}</span>
                                )}
                            </div>
                            
                            <div className="flex justify-between items-center text-sm">
                                <span className="text-gray-500">Gmail</span>
                                {isEditing ? (
                                    <input 
                                        type="email"
                                        value={editGmail}
                                        onChange={(e) => setEditGmail(e.target.value)}
                                        className={`${AppStyles.inputDark} w-40 text-right h-8 py-1 px-2`}
                                        placeholder="ejemplo@gmail.com"
                                    />
                                ) : (
                                    <span className="text-white text-base">{user.gmail || '-'}</span>
                                )}
                            </div>
                        </div>

                        <div className="w-full mt-4 flex justify-end">
                            {isEditing ? (
                                <div className="flex items-center gap-2">
                                    <button 
                                        onClick={() => {
                                            setIsEditing(false);
                                            const resetPhone = splitArgentinePhone(user.caracteristica, user.telefono);
                                            setEditCaracteristica(resetPhone.areaCode);
                                            setEditTelefono(resetPhone.phoneNumber);
                                            setEditGmail(user.gmail || '');
                                        }}
                                        disabled={saving}
                                        className="p-1.5 bg-gray-500/20 text-gray-400 hover:text-white rounded-lg transition-colors"
                                    >
                                        <X size={16} />
                                    </button>
                                    <button 
                                        onClick={handleSave}
                                        disabled={saving}
                                        className="flex items-center gap-1 px-3 py-1.5 bg-green-500/20 text-green-400 hover:bg-green-500/30 rounded-lg transition-colors font-bold text-sm"
                                    >
                                        {saving ? <Loader2 size={16} className="animate-spin" /> : <Check size={16} />}
                                        Guardar
                                    </button>
                                </div>
                            ) : (
                                <button 
                                    onClick={() => setIsEditing(true)}
                                    className="flex items-center gap-1.5 text-xs font-bold text-gray-400 hover:text-white transition-colors"
                                >
                                    <Pencil size={12} />
                                    Editar Contacto
                                </button>
                            )}
                        </div>

                        <button 
                            onClick={() => setShowHistory(true)}
                            className="mt-6 w-full flex justify-center items-center gap-2 bg-blue-500/20 hover:bg-blue-500/30 text-blue-400 text-sm py-2.5 px-4 rounded-xl transition-colors border border-blue-500/30 font-bold tracking-wide"
                        >
                            <FileText className="w-5 h-5" />
                            HISTORIAL DE PAGOS
                        </button>
                    </div>
                </Card>

                {/* PLANES DERECHA */}
                <div className="lg:col-span-2 space-y-6">
                    <h3 className="text-xl font-black text-white flex items-center gap-2">
                        <Zap className="w-6 h-6 text-green-500" /> ESTADO DE SUSCRIPCIONES
                    </h3>
                    <div className="grid gap-4">
                        {user.userPlans
                            ?.sort((a, b) => new Date(a.fechaVencimiento).getTime() - new Date(b.fechaVencimiento).getTime())
                            .slice(-5)
                            .map(up => {
                                const isActivoDate = isPlanActuallyActive(up.fechaVencimiento, up.activo);
                                return (
                                    <div key={up.id} className={`p-6 rounded-2xl border flex justify-between items-center bg-gray-900/60 backdrop-blur-md relative overflow-hidden ${isActivoDate ? 'border-green-500/30' : 'border-red-500/20 opacity-60'}`}>
                                        {isActivoDate && <div className="absolute left-0 top-0 bottom-0 w-1 bg-green-500"></div>}
                                        <div>
                                            <h4 className="text-lg font-bold text-white">{up.plan.nombre}</h4>
                                            <p className="text-xs text-gray-500 uppercase font-bold">{up.plan.tipo}</p>
                                        </div>
                                        <div className="text-right">
                                            <p className="text-[10px] text-gray-500 font-bold">VENCIMIENTO</p>
                                            <p className={`font-mono ${isActivoDate ? 'text-green-400' : 'text-red-400'}`}>
                                                {new Date(up.fechaVencimiento).toLocaleDateString()}
                                            </p>
                                        </div>
                                    </div>
                                );
                            })}
                        {(!user.userPlans || user.userPlans.length === 0) && (
                            <div className="p-10 border border-dashed border-white/10 rounded-2xl text-center text-gray-500 italic">No registra planes en la base de datos</div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};