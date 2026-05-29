const FoodItem = ({ food }) => {
    const name = food.available==="yes" ? food.name :
    <span style={{ color: 'red' }}>
      {food.name}
    </span>;
    return (
        <tr>
            <td style={{ padding:'5px'}}>{name}</td>
            <td style={{ padding:'5px'}}>{food.description}</td>
            <td style={{ padding:'5px'}}>{food.price} </td>
        </tr>

        // <div> 
        //   <p>{food.description}</p>
        //   <p>Price: {food.price}</p>
       // </div> 

    );
};
export default FoodItem;
