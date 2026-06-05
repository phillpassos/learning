import React from 'react'
import MultiImportComponent from '@/components/MultiImportComponent'

const TemplateExpressions = () => {
    const name = 'This is a name. Believe me';
    const data = {
        age: 30,
        job: 'Developer',
    }

  return (
    <div>
        <h1>Hey! {name}</h1>
        <p>Age: {data.age}</p>
        <p>Job: {data.job}</p>
        <p>{4 + 4}</p>
        <p>{console.log('built in functions aswell')}</p>
        <MultiImportComponent></MultiImportComponent>
    </div>
  )
}

export default TemplateExpressions