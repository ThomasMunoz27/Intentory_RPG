import Swal from "sweetalert2";

export const swalError = (title:string, message?: string) => {
    Swal.fire({
    icon: "error",
    title: `${title}`,
    text: `${message || ""}`,
    });
}