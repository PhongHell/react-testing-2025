import "./App.css";
import "@shopify/polaris/build/esm/styles.css";
import {
  AppProvider,
  Page,
  Grid,
  Card,
  Form,
  FormLayout,
  TextField,
  Button,
  Icon,
  DataTable,
  InlineStack,
  Text,
  Box,
  Select,
} from "@shopify/polaris";
import { DeleteIcon } from "@shopify/polaris-icons";
import { useForm, Controller, useFieldArray, get } from "react-hook-form";
import en from "@shopify/polaris/locales/en.json";

function App() {
  const discountTypeValues = {
    none: "n",
    percent: "p",
    each: "e",
  };

  const discountTypeLabels = {
    none: "None",
    percent: "% discount",
    each: "Discount / each",
  };
  const defaultOption = {
    title: "",
    subtitle: "",
    label: "",
    quantity: "",
    discountType: discountTypeValues.none,
    amount: "",
  };

  const getAmountSuffix = (discountType) => {
    switch (discountType) {
      case discountTypeValues.percent:
        return "%";
      case discountTypeValues.each:
        return "$";
      default:
        return "";
    }
  };
  const { control, handleSubmit, watch } = useForm({
    defaultValues: {
      campaign: "",
      title: "",
      description: "",
      options: [defaultOption, defaultOption],
    },
    mode: "onBlur",
  });

  const { fields, append, remove } = useFieldArray({
    control,
    name: "options",
  });

  const onSubmit = (data) => {
    alert("form validation success, check console for data");
    console.log("Submit:", data);
  };

  const previewData = watch();
  return (
    <AppProvider i18n={en}>
      <Page title="Create campaign">
        <Grid>
          <Grid.Cell columnSpan={{ xs: 6, md: 6, lg: 6 }}>
            <div style={{ marginBottom: "20px" }}>
              <Card sectioned>
                <Form onSubmit={handleSubmit(onSubmit)}>
                  <FormLayout>
                    <Controller
                      name="campaign"
                      control={control}
                      rules={{ required: "Campaign Name không được trống" }}
                      render={({ field, fieldState }) => (
                        <TextField
                          label="Campaign *"
                          value={field.value}
                          onChange={field.onChange}
                          error={fieldState.error?.message}
                        />
                      )}
                    />

                    {/* Title */}
                    <Controller
                      name="title"
                      control={control}
                      render={({ field }) => (
                        <TextField
                          label="Title"
                          value={field.value}
                          onChange={field.onChange}
                        />
                      )}
                    />

                    {/* Description */}
                    <Controller
                      name="description"
                      control={control}
                      render={({ field }) => (
                        <TextField
                          label="Description"
                          value={field.value}
                          onChange={field.onChange}
                          multiline={4}
                        />
                      )}
                    />
                  </FormLayout>
                </Form>
              </Card>
            </div>
            {/* Dynamic Options */}
            {fields.map((item, index) => (
              <div key={item.id} style={{ marginBottom: "16px" }}>
                <Card sectioned title={`Option ${index + 1}`}>
                  <InlineStack align="space-between" blockAlign="center">
                    <Text as="h1" fontWeight="bold">
                      Option {index + 1}
                    </Text>
                    {fields.length > 1 && (
                      <Box
                        onClick={() => remove(index)}
                        style={{ cursor: "pointer" }}
                      >
                        <Icon source={DeleteIcon} tone="critical" />
                      </Box>
                    )}
                  </InlineStack>
                  <Grid>
                    <Grid.Cell columnSpan={{ xs: 12, sm: 4, md: 4, lg: 4 }}>
                      <Controller
                        name={`options.${index}.title`}
                        control={control}
                        rules={{ required: "Title không được để trống" }}
                        render={({ field, fieldState }) => (
                          <TextField
                            label="Title *"
                            value={field.value}
                            onChange={field.onChange}
                            error={fieldState.error?.message}
                          />
                        )}
                      />
                    </Grid.Cell>

                    <Grid.Cell columnSpan={{ xs: 12, sm: 4, md: 4, lg: 4 }}>
                      <Controller
                        name={`options.${index}.subtitle`}
                        control={control}
                        render={({ field }) => (
                          <TextField
                            label="Subtitle"
                            value={field.value}
                            onChange={field.onChange}
                          />
                        )}
                      />
                    </Grid.Cell>

                    <Grid.Cell columnSpan={{ xs: 12, sm: 4, md: 4, lg: 4 }}>
                      <Controller
                        name={`options.${index}.label`}
                        control={control}
                        render={({ field }) => (
                          <TextField
                            label="Label (Optional)"
                            value={field.value}
                            onChange={field.onChange}
                          />
                        )}
                      />
                    </Grid.Cell>
                  </Grid>

                  <Grid>
                    <Grid.Cell columnSpan={{ xs: 12, sm: 4, md: 4, lg: 4 }}>
                      <Controller
                        name={`options.${index}.quantity`}
                        control={control}
                        rules={{
                          required: "Quantity không được để trống",
                          pattern: {
                            value: /^[0-9]+$/,
                            message: "Must be a number",
                          },
                        }}
                        render={({ field, fieldState }) => (
                          <TextField
                            type="number"
                            label="Quantity *"
                            value={field.value}
                            onChange={field.onChange}
                            error={fieldState.error?.message}
                          />
                        )}
                      />
                    </Grid.Cell>

                    <Grid.Cell columnSpan={{ xs: 12, sm: 4, md: 4, lg: 4 }}>
                      <Controller
                        name={`options.${index}.discountType`}
                        control={control}
                        render={({ field, fieldState }) => (
                          <Select
                            label="Discount Type"
                            options={[
                              { label: "None", value: discountTypeValues.none },
                              {
                                label: "% discount",
                                value: discountTypeValues.percent,
                              },
                              {
                                label: "Discount / each",
                                value: discountTypeValues.each,
                              },
                            ]}
                            value={field.value || discountTypeValues.none}
                            onChange={field.onChange}
                            error={fieldState.error?.message}
                          />
                        )}
                      />
                    </Grid.Cell>
                    {watch(`options.${index}.discountType`) !==
                      discountTypeValues.none && (
                      <Grid.Cell columnSpan={{ xs: 12, sm: 4, md: 4, lg: 4 }}>
                        <Controller
                          name={`options.${index}.amount`}
                          control={control}
                          rules={{
                            required: "Amount không được để trống",
                            pattern: {
                              value: /^[0-9]+$/,
                              message: "Must be a number",
                            },
                          }}
                          render={({ field, fieldState }) => {
                            const discountType = watch(
                              `options.${index}.discountType`
                            );

                            console.log("discountType", discountType);
                            return (
                              <TextField
                                type="number"
                                label="Amount *"
                                value={field.value}
                                onChange={field.onChange}
                                error={fieldState.error?.message}
                                suffix={getAmountSuffix(discountType)}
                              />
                            );
                          }}
                        />
                      </Grid.Cell>
                    )}
                  </Grid>
                </Card>
              </div>
            ))}

            <Box marginBlockEnd="300">
              <Button onClick={() => {
                const lastQuantity = previewData.options[fields.length - 1]?.quantity || 0;
                append({ ...defaultOption, quantity: Number(lastQuantity) + 1 });
              }} primary>
                + Add Option
              </Button>
              <Button submit primary onClick={handleSubmit(onSubmit)}>
                Submit
              </Button>
            </Box>
          </Grid.Cell>

          {/* preview */}
          <Grid.Cell columnSpan={{ xs: 6, md: 6, lg: 6 }}>
            <Card title="Preview" sectioned>
              <Text fontWeight="bold">Preview</Text>
              <div style={{ marginBottom: "20px", textAlign: "center" }}>
                <Text fontWeight="bold">Buy More and Save</Text>
              </div>
              <Text fontWeight="bold">Apply for all products in store</Text>

              <DataTable
                columnContentTypes={[
                  "text", // Title
                  "text", // Subtitle
                  "text", // Label
                  "text", // Quantity
                  "text", // Discount Type
                  "text", // Amount
                ]}
                headings={[
                  "Title",
                  "Subtitle",
                  "Label",
                  "Quantity",
                  "Discount Type",
                  "Amount",
                ]}
                rows={previewData.options.map((opt) => [
                  opt.title,
                  opt.subtitle,
                  opt.label,
                  opt.quantity,
                  discountTypeLabels[opt.discountType],
                  opt.discountType !== discountTypeValues.none
                    ? `${opt.amount} ${getAmountSuffix(opt.discountType)}`
                    : "",
                ])}
              />
            </Card>
          </Grid.Cell>
        </Grid>
      </Page>
    </AppProvider>
  );
}

export default App;
