import { isAxiosError } from "axios";
import { ERROR_MESSAGES, ERROR_TYPES } from "../constants";


export const handleError = (error: Error | null) => {

    console.log(error);

    if (error?.message === ERROR_TYPES.NETWORK_ERROR) {
        return 'Error en el servidor. Por favor, intente nuevamente más tarde.';
    }

    if (isAxiosError(error)) {
        const status = error.response?.status;

        if (status === 401) {
            return ERROR_MESSAGES.UNAUTHORIZED;
        }
    }
}