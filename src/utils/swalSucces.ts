import Swal from "sweetalert2";

export const swalSucces = (title: string, message?: string) => {
    Swal.fire({
    title: `${title}`,
    text: `${message || ""}`,
    icon: "success"
    });
}