import React from 'react';
import useEscapeKey from '../../hooks/useEscapeKey';
export const ToastContext = React.createContext();


function ToastProvider({children}) {
  const [toastList,setToastList]=React.useState([]);
  useEscapeKey(()=>{
        setToastList([]);
     });
 
  const createToast =React.useCallback(({message,variant})=>{
    const newToastObj ={
      id:crypto.randomUUID(),
      message,
      variant
    }
    setToastList([...toastList,newToastObj]);   
  },[toastList]);

  const deleteToast = React.useCallback((id)=>{
setToastList(
toastList.filter((toast)=>toast.id !== id)
)
  },[toastList]);

  const value = React.useMemo(()=>{
    return({toastList,setToastList,createToast,deleteToast})
  },[toastList,createToast,deleteToast]);
  return (<ToastContext.Provider value={value}>
   {children}
  </ToastContext.Provider>);
}

export default ToastProvider;
