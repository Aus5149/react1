

function MenuItem({name, price, nutritionalInfo}){
  return(
    <>
    <p>
      <strong>{name}</strong> | {price}
      <NutritionalInfo nutritionalInfo={nutritionalInfo}/>
    </p>
    </>
  )
}




function Catagory({title, foods}){
  return(
  <div>
    <h2>{title}</h2>
    {foods}
  </div>
  )
}

const friedChicken = (
  <>
 <MenuItem 
 name={"2pc Fried Chicken Set"} 
 price={"RM 10.00"}
 nutritionalInfo={{calories: 207, protein: 2, carbs: 33, fat: 6}} />

<MenuItem 
name={"6pc nugget"} 
price={"RM 6.00"} 
nutritionalInfo={{calories: 207, protein: 2, carbs: 33, fat: 6}}/>
  </>
)

const dessert = (
  <>
<MenuItem
name={"Ice Cream"}
price={"RM 5.00"}
nutritionalInfo={{calories: 207, protein: 2, carbs: 33, fat: 6}}
 />
 <MenuItem
name={"Apple Pie"}
price={"RM 2.00"}
nutritionalInfo={{calories: 270, protein: 1, carbs: 43, fat: 10}}
/>
</>
)

function App(){
  return(
    <>
    <h1>Uncle Haris Fried Chicken</h1>
    <Catagory title={"Fried Chicken"} foods={friedChicken}/>
    <Catagory title={"Dessert"} foods={dessert}/>
    </>
  )
}



function NutritionalInfo({nutritionalInfo}){
  return(
    <div>
      <p>Calories: {nutritionalInfo?.calories} kcal</p>
      <p>Protein: {nutritionalInfo?.protein} kcal</p>
      <p>Carbs: {nutritionalInfo?.carbs} kcal</p>
      <p>Fat: {nutritionalInfo?.fat} kcal</p>
    </div>
  )
}

export default App
