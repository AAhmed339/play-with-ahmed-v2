// Share in-flight initialization, but allow a new attempt after transient failure.
export function retryableTask(factory){
 let pending;
 return ()=>pending??=(async()=>factory())().catch(error=>{pending=undefined;throw error});
}
