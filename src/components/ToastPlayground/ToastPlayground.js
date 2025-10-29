import React from 'react';

import Button from '../Button';

import styles from './ToastPlayground.module.css';
import ToastShelf from '../ToastShelf';
import {ToastContext} from '../ToastProvider';
const VARIANT_OPTIONS = ['notice', 'warning', 'success', 'error'];
function ToastPlayground() {
  const [message,setMessage]=React.useState("");
  const [variant,setVariant]=React.useState(VARIANT_OPTIONS[0]);
  const {createToast}=React.useContext(ToastContext);
  
  return (
     <div className={styles.wrapper}>
      <header>
        <img alt="Cute toast mascot" src="/toast.png" />
        <h1>Toast Playground</h1>
      </header>
      <div className={styles.controlsWrapper}>
      
       <form onSubmit={(event)=>{
          event.preventDefault();
          createToast({message,variant});
          setMessage("");
          setVariant(VARIANT_OPTIONS[0]);
       }}>
         <div className={styles.row}>
          <label
            htmlFor="message"
            className={styles.label}
            style={{ alignSelf: 'baseline' }}
          >
            Message
          </label>
          <div className={styles.inputWrapper}>
            <textarea id="message" name="message" value={message} className={styles.messageInput} onChange={(event)=>{
              setMessage(event.target.value);
            }}/>
          </div>
        </div>

        <div className={styles.row}>
          <div className={styles.label}>Variant</div>
          <div
            className={`${styles.inputWrapper} ${styles.radioWrapper}`}
          >
         {
           VARIANT_OPTIONS.map((option,index)=>{
          
            return(<label htmlFor={option} key={index}>
              <input
                id={option}
                type="radio"
                name="variant"
                value={option}
                checked={option === variant}
                onChange={(event)=>{
                  setVariant(event.target.value);
                }}
              />
              {option}
            </label>);
           })
         }

           
          </div>
        </div>
        <div className={styles.row}>
          <div className={styles.label} />
          <div
            className={`${styles.inputWrapper} ${styles.radioWrapper}`}
          >
            <Button >Pop Toast!</Button>
          </div>
          
        </div>
       </form>
      </div>
      <ToastShelf/>
    </div>
  );
}

export default ToastPlayground;
