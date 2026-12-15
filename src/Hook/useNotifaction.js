import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

//to make notifications to any component
//"warning" and "warn" are both used across the app, and a call with no type is
//still a message the user has to see, so only success/info are special-cased.
const notify = (msg, type) => {
    if (type === "warn" || type === "warning")
        toast.warn(msg)
    else if (type === "success")
        toast.success(msg)
    else if (type === "info")
        toast.info(msg)
    else
        toast.error(msg)
};

export default notify;
