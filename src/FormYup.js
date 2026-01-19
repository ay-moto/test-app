const schema = yup.object({
    name: yup
    .string()
    .label('お名前')
    .required(`${label}必須です`)
    .max(20, `${label}は20文字以内で入力`)
})