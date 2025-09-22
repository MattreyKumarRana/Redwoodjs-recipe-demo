import {
  Form,
  FormError,
  FieldError,
  Label,
  TextField,
  NumberField,
  Submit,
} from '@redwoodjs/forms'

const UserRecipeForm = (props) => {
  const onSubmit = (data) => {
    props.onSave(data, props?.userRecipe?.id)
  }

  return (
    <div className="rw-form-wrapper">
      <Form onSubmit={onSubmit} error={props.error}>
        <FormError
          error={props.error}
          wrapperClassName="rw-form-error-wrapper"
          titleClassName="rw-form-error-title"
          listClassName="rw-form-error-list"
        />

        <Label
          name="title"
          className="rw-label"
          errorClassName="rw-label rw-label-error"
        >
          Title
        </Label>

        <TextField
          name="title"
          defaultValue={props.userRecipe?.title}
          className="rw-input"
          errorClassName="rw-input rw-input-error"
          validation={{ required: true }}
        />

        <FieldError name="title" className="rw-field-error" />

        <Label
          name="description"
          className="rw-label"
          errorClassName="rw-label rw-label-error"
        >
          Description
        </Label>

        <TextField
          name="description"
          defaultValue={props.userRecipe?.description}
          className="rw-input"
          errorClassName="rw-input rw-input-error"
        />

        <FieldError name="description" className="rw-field-error" />

        <Label
          name="ingredients"
          className="rw-label"
          errorClassName="rw-label rw-label-error"
        >
          Ingredients
        </Label>

        <TextField
          name="ingredients"
          defaultValue={props.userRecipe?.ingredients}
          className="rw-input"
          errorClassName="rw-input rw-input-error"
        />

        <FieldError name="ingredients" className="rw-field-error" />

        <Label
          name="steps"
          className="rw-label"
          errorClassName="rw-label rw-label-error"
        >
          Steps
        </Label>

        <TextField
          name="steps"
          defaultValue={props.userRecipe?.steps}
          className="rw-input"
          errorClassName="rw-input rw-input-error"
        />

        <FieldError name="steps" className="rw-field-error" />

        <Label
          name="imageUrl"
          className="rw-label"
          errorClassName="rw-label rw-label-error"
        >
          Image
        </Label>

        <TextField
          name="imageUrl"
          defaultValue={props.userRecipe?.imageUrl}
          className="rw-input"
          errorClassName="rw-input rw-input-error"
        />

        <FieldError name="imageUrl" className="rw-field-error" />

        <div className="rw-button-group">
          <Submit disabled={props.loading} className="rw-button rw-button-blue">
            Save
          </Submit>
        </div>
      </Form>
    </div>
  )
}

export default UserRecipeForm
