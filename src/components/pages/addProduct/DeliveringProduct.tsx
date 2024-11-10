import FromCreator from '@/components/form/FromCreator';

const DeliveringProduct = ({ parameters, handleParameters }) => {
  return <FromCreator info={parameters} handler={() => handleParameters()} />;
};

export default DeliveringProduct;
