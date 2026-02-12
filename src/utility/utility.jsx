import axios from "axios";
import Swal from "sweetalert2";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

// Create an instance of axios
// Create an instance of axios
const api = axios.create({
    // baseURL: "http://localhost:9001/api/v1", // Use localhost as per your curl commands
    baseURL: "http://192.168.1.15:9001/api/v1", // Network Error suggests this IP is unreachable or incorrect
    headers: {
        "Content-Type": "application/json",
    },
});

// Add a request interceptor to dynamically set Authorization header
api.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem("microfinancetoken");
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

// Add a response interceptor
api.interceptors.response.use(
    (response) => {
        return response;
    },
    (error) => {
        // Log error only if status is NOT 409 (since 409 is handled gracefully in UI)
        // if (error.response?.status !== 409) {
        //     console.error("API Request Failed:", error.message);
        // }

        if (error.response?.status === 401 || error.response?.status === 403) {
            // Optional: Handle unauthorized access
            // localStorage.removeItem("microfinancetoken");
            // window.location.href = "/login";
        }
        return Promise.reject(error);
    }
);

// Function to handle GET requests
export const getData = async (endpoint) => {
    try {
        const response = await api.get(endpoint);
        return response.data;
    } catch (error) {
        console.error("Error fetching data:", error);
        throw error;
    }
};

// Function to handle POST requests
export const postData = async (endpoint, data) => {
    try {
        const response = await api.post(endpoint, data);
        return response.data;
    } catch (error) {
        // Don't log 409 (Conflict) errors — they are handled gracefully in the UI
        if (error.response?.status !== 409) {
            console.error("Error posting data:", error);
        }
        throw error;
    }
};

// Function to handle image file uploads
export const ImageFileUpload = async (
    ImageUrl,
    data
) => {
    try {
        const response = await api.post(ImageUrl, data, {
            headers: {
                "Content-Type": "multipart/form-data",
            },
        });
        return response.data;
    } catch (error) {
        console.error("Error posting data:", error);
        throw error;
    }
};

// Function to validate image files
// Returns error message if validation fails, null if valid
export const validateImageFile = (file) => {
    // Check if file exists
    if (!file) {
        return "Please select a file";
    }

    // Check file size (max 5MB)
    const maxSize = 5 * 1024 * 1024; // 5MB in bytes
    if (file.size > maxSize) {
        return "File size should be less than 5MB";
    }

    if (file.size === 0) {
        return "Please select a valid file";
    }
    const validImageTypes = [
        "image/jpeg",
        "image/jpg",
        "image/png",
        "image/gif",
        "image/webp",
    ];

    if (!validImageTypes.includes(file.type) && !file.type.startsWith("image/")) {
        return "Please select a valid image file (JPG, JPEG, PNG, GIF, WebP)";
    }

    return null; // Valid file
};

// Function to upload a single image file and return the URL
// Includes built-in validation for file type, size, and format
// Usage: const imageUrl = await uploadImageAndGetUrl(file, '/admin/upload-single');
export const uploadImageAndGetUrl = async (
    file,
    uploadEndpoint = "/users/upload"
) => {
    // Validate file type - check for common image formats
    const validImageTypes = [
        "image/jpeg",
        "image/jpg",
        "image/png",
        "image/gif",
        "image/webp",
    ];
    if (!validImageTypes.includes(file.type) && !file.type.startsWith("image/")) {
        throw new Error(
            "Please select a valid image file (JPG, JPEG, PNG, GIF, WebP)"
        );
    }

    // Validate file size (max 5MB)
    const maxSize = 5 * 1024 * 1024; // 5MB in bytes
    if (file.size > maxSize) {
        throw new Error("Image size should be less than 5MB");
    }

    // Validate minimum file size (avoid empty files)
    if (file.size === 0) {
        throw new Error("Please select a valid image file");
    }

    try {
        const uploadFormData = new FormData();
        uploadFormData.append("file", file);

        const uploadResponse = await ImageFileUpload(
            uploadEndpoint,
            uploadFormData
        );

        if (uploadResponse.success) {
            return uploadResponse.data.url;
        } else {
            throw new Error(uploadResponse.message || "Failed to upload image");
        }
    } catch (error) {
        console.error("Error uploading image:", error);
        throw error;
    }
};

// Function to handle PUT requests
export const putData = async (endpoint, data) => {
    try {
        const response = await api.put(endpoint, data);
        return response.data;
    } catch (error) {
        console.error("Error updating data:", error);
        throw error;
    }
};

export const putFormData = async (
    endpoint,
    data
) => {
    try {
        const response = await api.put(endpoint, data);
        return response.data;
    } catch (error) {
        console.error("Error updating data:", error);
        throw error;
    }
};

// Function to get user data
export const getUserData = async () => {
    try {
        const response = await api.get('/user/get-info');
        return response.data;
    } catch (error) {
        console.error("Error fetching user data:", error);
        throw error;
    }
};

// Function to handle DELETE requests
export const deleteData = async (
    endpoint,
    data
) => {
    try {
        const response = await api.delete(endpoint, { data });
        return response.data;
    } catch (error) {
        console.error("Error deleting data:", error);
        throw error;
    }
};

// OTP Functions
export const sendOTP = async (phone) => {
    try {
        const response = await api.post('auth/user/send-otp', {
            phone: phone
        });
        return response.data;
    } catch (error) {
        console.error('Error sending OTP:', error);
        throw error;
    }
};

export const verifyOTP = async (phone, otp) => {
    try {
        const response = await api.post('/auth/user/verify-otp', {
            phone: phone,
            otp: otp
        });
        return response.data;
    } catch (error) {
        console.error('Error verifying OTP:', error);
        throw error;
    }
};






export const deleteWithConfirmation = async (
    itemName,
    apiEndpoint,
    payload,
    onSuccess,
    customSuccessMessage
) => {
    const result = await Swal.fire({
        title: "Are you sure?",
        text: `You want to delete "${itemName}"?`,
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor: "#ef4444",
        cancelButtonColor: "#6b7280",
        confirmButtonText: "Yes, delete it!",
        cancelButtonText: "Cancel",
        customClass: {
            popup: "dark:bg-gray-800 dark:text-white",
            title: "dark:text-white",
            htmlContainer: "dark:text-gray-300",
            confirmButton: "dark:bg-red-600 dark:hover:bg-red-700",
            cancelButton: "dark:bg-gray-600 dark:hover:bg-gray-700",
        },
    });

    if (!result.isConfirmed) {
        return false;
    }

    try {
        // Show loading state
        Swal.fire({
            title: "Deleting...",
            text: "Please wait while we delete the item.",
            allowOutsideClick: false,
            showConfirmButton: false,
            willOpen: () => {
                Swal.showLoading();
            },
            customClass: {
                popup: "dark:bg-gray-800 dark:text-white",
                title: "dark:text-white",
                htmlContainer: "dark:text-gray-300",
            },
        });

        await deleteData(apiEndpoint, payload);

        Swal.fire({
            title: "Deleted!",
            text:
                customSuccessMessage || `"${itemName}" has been deleted successfully.`,
            icon: "success",
            timer: 2000,
            showConfirmButton: false,
            customClass: {
                popup: "dark:bg-gray-800 dark:text-white",
                title: "dark:text-white",
                htmlContainer: "dark:text-gray-300",
            },
        });

        // Call success callback
        if (onSuccess) {
            onSuccess();
        }

        return true;
    } catch (error) {
        console.error("Error deleting item:", error);
        Swal.fire({
            title: "Error!",
            text: "Failed to delete the item. Please try again.",
            icon: "error",
            confirmButtonColor: "#ef4444",
            customClass: {
                popup: "dark:bg-gray-800 dark:text-white",
                title: "dark:text-white",
                htmlContainer: "dark:text-gray-300",
                confirmButton: "dark:bg-red-600 dark:hover:bg-red-700",
            },
        });
        return false;
    }
};
export const deleteWithConfirmationpost = async (
    itemName,
    apiEndpoint,
    payload,
    onSuccess,
    customSuccessMessage
) => {
    const result = await Swal.fire({
        title: "Are you sure?",
        text: `You want to delete "${itemName}"?`,
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor: "#ef4444",
        cancelButtonColor: "#6b7280",
        confirmButtonText: "Yes, delete it!",
        cancelButtonText: "Cancel",
        customClass: {
            popup: "dark:bg-gray-800 dark:text-white",
            title: "dark:text-white",
            htmlContainer: "dark:text-gray-300",
            confirmButton: "dark:bg-red-600 dark:hover:bg-red-700",
            cancelButton: "dark:bg-gray-600 dark:hover:bg-gray-700",
        },
    });

    if (!result.isConfirmed) {
        return false;
    }

    try {
        // Show loading state
        Swal.fire({
            title: "Deleting...",
            text: "Please wait while we delete the item.",
            allowOutsideClick: false,
            showConfirmButton: false,
            willOpen: () => {
                Swal.showLoading();
            },
            customClass: {
                popup: "dark:bg-gray-800 dark:text-white",
                title: "dark:text-white",
                htmlContainer: "dark:text-gray-300",
            },
        });

        await postData(apiEndpoint, payload);

        // Close loading and show success
        Swal.fire({
            title: "Deleted!",
            text:
                customSuccessMessage || `"${itemName}" has been deleted successfully.`,
            icon: "success",
            timer: 2000,
            showConfirmButton: false,
            customClass: {
                popup: "dark:bg-gray-800 dark:text-white",
                title: "dark:text-white",
                htmlContainer: "dark:text-gray-300",
            },
        });

        // Call success callback
        if (onSuccess) {
            onSuccess();
        }

        return true;
    } catch (error) {
        console.error("Error deleting item:", error);
        Swal.fire({
            title: "Error!",
            text: "Failed to delete the item. Please try again.",
            icon: "error",
            confirmButtonColor: "#ef4444",
            customClass: {
                popup: "dark:bg-gray-800 dark:text-white",
                title: "dark:text-white",
                htmlContainer: "dark:text-gray-300",
                confirmButton: "dark:bg-red-600 dark:hover:bg-red-700",
            },
        });
        return false;
    }
};

export const uploadSingleImage = async (file) => {
    try {

        if (!file) {

            toast.error("Please select a file to upload");
            return null;
        }

        const formData = new FormData();
        formData.append('image', file);
        const response = await api.post('upload/single', formData, {
            headers: {
                "Content-Type": "multipart/form-data",
            },
        });


        if (response && response?.data) {
            const url = response?.data?.imageUrl;
            if (url) {

                return url;
            } else {
                toast.error("Upload failed - no URL returned");
                return null;
            }
        } else {

            toast.error("Upload failed - invalid response");
            return null;
        }
    } catch (error) {
        console.error("Error uploading single image:", error);
        console.error("Error response:", error.response);
        const errorMessage = error.response?.data?.message || error.message || "Failed to upload image";
        toast.error(errorMessage);
        throw error;
    }
};

// Common verify function with confirmation dialog
export const verifyWithConfirmation = async (
    itemName,
    apiEndpoint,
    payload,
    onSuccess,
    customSuccessMessage
) => {
    const result = await Swal.fire({
        title: "Verify Service?",
        text: `Are you sure you want to verify "${itemName}"? This action confirms the service meets all quality standards.`,
        icon: "question",
        showCancelButton: true,
        confirmButtonColor: "#10b981",
        cancelButtonColor: "#6b7280",
        confirmButtonText: "Yes, Verify",
        cancelButtonText: "Cancel",
        customClass: {
            popup: "dark:bg-gray-800 dark:text-white",
            title: "dark:text-white",
            htmlContainer: "dark:text-gray-300",
            confirmButton: "dark:bg-green-600 dark:hover:bg-green-700",
            cancelButton: "dark:bg-gray-600 dark:hover:bg-gray-700",
        },
    });

    if (!result.isConfirmed) {
        return false;
    }

    try {
        // Show loading state
        Swal.fire({
            title: "Verifying...",
            text: "Please wait while we verify the item.",
            allowOutsideClick: false,
            showConfirmButton: false,
            willOpen: () => {
                Swal.showLoading();
            },
            customClass: {
                popup: "dark:bg-gray-800 dark:text-white",
                title: "dark:text-white",
                htmlContainer: "dark:text-gray-300",
            },
        });

        await postData(apiEndpoint, payload);

        // Close loading and show success
        Swal.fire({
            title: "Verified!",
            text:
                customSuccessMessage || `"${itemName}" has been verified successfully.`,
            icon: "success",
            timer: 2000,
            showConfirmButton: false,
            customClass: {
                popup: "dark:bg-gray-800 dark:text-white",
                title: "dark:text-white",
                htmlContainer: "dark:text-gray-300",
            },
        });

        // Call success callback
        if (onSuccess) {
            onSuccess();
        }

        return true;
    } catch (error) {
        console.error("Error verifying item:", error);
        Swal.fire({
            title: "Error!",
            text: "Failed to verify the item. Please try again.",
            icon: "error",
            confirmButtonColor: "#ef4444",
            customClass: {
                popup: "dark:bg-gray-800 dark:text-white",
                title: "dark:text-white",
                htmlContainer: "dark:text-gray-300",
                confirmButton: "dark:bg-red-600 dark:hover:bg-red-700",
            },
        });
        return false;
    }
};