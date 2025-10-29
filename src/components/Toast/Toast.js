import React from 'react';
import {
  AlertOctagon,
  AlertTriangle,
  CheckCircle,
  Info,
  X,
} from 'react-feather';

import VisuallyHidden from '../VisuallyHidden';
import { ToastContext } from '../ToastProvider';
import styles from './Toast.module.css';

const ICONS_BY_VARIANT = {
  notice: Info,
  warning: AlertTriangle,
  success: CheckCircle,
  error: AlertOctagon,
};

function Toast({id,variant,updateToastlist,children}) {
  const className = `${styles.toast} ${styles[variant]}`;
  const Icon =  ICONS_BY_VARIANT[variant];
  const {deleteToast}=React.useContext(ToastContext);
 
  return (
    <div className={className}>
      <div className={styles.iconContainer}>
        <Icon size={24} />
      
      </div>
      <p className={styles.content}>
          <VisuallyHidden>{variant} -</VisuallyHidden>
       {children}
      </p>
      <button className={styles.closeButton} onClick={()=>deleteToast(id)}>
        <X size={24} aria-label="Dismiss icon" aria-live="off" />
        
      </button>
    </div>
  );
}

export default Toast;
