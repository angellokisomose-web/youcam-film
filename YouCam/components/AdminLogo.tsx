import { Shield } from "lucide-react";

export function AdminLogo() {
    return (
        <div className="admin-logo">
            <Shield size={40} strokeWidth={1.5} />
            <span>YouCam Admin</span>
        </div>
    );
}
