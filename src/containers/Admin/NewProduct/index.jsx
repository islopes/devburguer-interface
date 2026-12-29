import { Controller, useForm } from "react-hook-form"
import { yupResolver } from "@hookform/resolvers/yup"
import * as yup from "yup"
import { ImageIcon } from "@phosphor-icons/react"
import { Container, Form, Label, InputGroup, Input, LabelUpload, Select, SubmitButton, ErrorMessage } from "./styles"
import { useEffect, useState } from "react"
import { api } from "../../../services/api"

const schema = yup
    .object({
        Name: yup.string().required(),
        price: yup.number().positive().required(),
        category: yup.number().required(),
        file: yup.mixed(),
    })

export function NewProduct() {
    const [fileName, setFileName] = useState(null)
    const [categories, setcategories] = useState([])

    useEffect(() => {

        async function loadCategories() {
            const { data } = await api.get("/categories")
            console.log(data);

            setcategories(data);
        }

        loadCategories();

    }, [])





    const {
        register,
        handleSubmit,
        control,
        formState: { errors },
    } = useForm({
        resolver: yupResolver(schema),
    })
    const onSubmit = (data) => {
        console.log(data);
    }


    return (
        <Container>
            <Form onSubmit={handleSubmit(onSubmit)}>
                <InputGroup>
                    <Label>Nome</Label>
                    <Input type="text" {...register("name")} />
                    <ErrorMessage>{errors?.Name?.message}</ErrorMessage>
                </InputGroup>

                <InputGroup>
                    <Label>Preço</Label>
                    <Input type="number" {...register("price")} />
                    <ErrorMessage>{errors?.price?.message}</ErrorMessage>
                </InputGroup>

                <InputGroup>
                    <LabelUpload>
                        <ImageIcon />
                        <input
                            type="file"
                            {...register("file")}
                            accept="image/png/img/jpeg"
                            onChange={(value) => {
                                setFileName(value?.target?.files[0]?.name);
                                register("file").onChange(value);
                            }}

                        />
                        {fileName || "Upload do Produto"}
                    </LabelUpload>
                </InputGroup>

                <InputGroup>
                    <Label>Categorias</Label>
                    <Controller
                        name="category"
                        control={control}
                        render={(filde) => (

                            <Select
                                {...filde}
                                options={categories}
                                getOptionLabel={(category) => category.name}
                                getOptionValue={(category) => category.id}
                                placeholder="Categorias"
                                menuPortalTarget={document.body}
                            />

                        )} />
                </InputGroup>

                <SubmitButton>Adicionar Produto</SubmitButton>
            </Form>

        </Container>
    );
}