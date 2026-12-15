import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

// One toast per message.
//
// The app used to render a <ToastContainer> inside several components at once
// (every product card on the home page had one), so a single call showed the
// same message several times. There is now one container, mounted once in App,
// and every call reuses a toast id built from its own text: repeating a message
// refreshes that toast instead of stacking another copy of it.
const notify = (msg, type) => {
  const options = { toastId: `${type || 'error'}::${msg}` };
  if (type === 'warn' || type === 'warning') toast.warn(msg, options);
  else if (type === 'success') toast.success(msg, options);
  else if (type === 'info') toast.info(msg, options);
  else toast.error(msg, options);
};

export default notify;
