const MultiPropsComponent = ({age, name}) => {
  return (
    <div>
      <h2>Details</h2>
      <ul>
        <li>Name: {name}</li>
        <li>Age: {age}</li>
      </ul>
    </div>
  )
}

export default MultiPropsComponent