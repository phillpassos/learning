import './SimpleStyleComponent.css'

const SimpleStyleComponent = () => {
  return (
    <div>
      <h1>CSS on component</h1>
      <p>This is a paragraph on the child component</p>
      <p className='my-comp-paragraph'>This is a paragraph on the child component but with class name</p>
    </div>
  )
}

export default SimpleStyleComponent