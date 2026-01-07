import { hasLowerCase, hasMinLength, hasNumber, hasSpecialChar, hasUpperCase } from "@/shared/schemas";
import { Box, Stack, Typography } from "@mui/material";
import type { FC } from "react";

interface PasswordRulesValidatorProps {
    password: string;
    repeatPassword: string;
}

const PasswordRulesValidator: FC<PasswordRulesValidatorProps> = ({ password, repeatPassword }) => {
    const rules = [
        { key: "hasMinimumCharacters", label: "At least 8 characters", validate: (password: string) => hasMinLength.safeParse(password).success },
        { key: "hasLowercaseLetter", label: "One lowercase letter", validate: (password: string) => hasLowerCase.safeParse(password).success },
        { key: "hasUppercaseLetter", label: "One uppercase letter", validate: (password: string) => hasUpperCase.safeParse(password).success },
        { key: "hasNumber", label: "One number", validate: (password: string) => hasNumber.safeParse(password).success },
        { key: "hasSpecialCharacter", label: "One special character", validate: (password: string) => hasSpecialChar.safeParse(password).success },
        { key: "repeatPassword", label: "Passwords match", validate: (password: string, repeatPassword: string) => password === repeatPassword }
    ];

    return (
        <Stack spacing={.5} mt={2}>
            {rules.map((rule) => {
                const isValid = password ? rule.validate(password, repeatPassword) : false;
                return (
                    <Stack key={rule.key} direction="row" alignItems="center" spacing={1.5} sx={{
                        color: ({ palette }) => isValid ? palette.success.main : palette.error.main
                    }} >
                        <Box fontSize={10} >
                            {isValid ? (
                                "✅"
                            ) : (
                                "❌"
                            )}
                        </Box>
                        <Typography variant="caption" sx={{ color: ({ palette }) => palette.text.primary }} >
                            {rule.label}
                        </Typography>
                    </Stack>
                );
            })}
        </Stack>
    );
};

export default PasswordRulesValidator;
