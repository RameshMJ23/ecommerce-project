import dayjs from 'dayjs';

export function getDeliveryDate(estimatedTime, withDay){
  if(withDay){
    return dayjs(estimatedTime).format('dddd, MMMM D')
  }else{
    return dayjs(estimatedTime).format('MMMM D');
  }
}
