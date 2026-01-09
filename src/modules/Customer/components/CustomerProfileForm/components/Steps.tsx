import { Step, StepLabel, Stepper, styled, type StepIconProps } from "@mui/material"
import type { FC } from "react";

const StyledStepper = styled(Stepper)(({ theme }) => ({
    gap: theme.spacing(2.5),
    "& .MuiStepLabel-label": {
        fontSize: ".790rem",

    },
    "& .MuiStep-root": {
        padding: 0,
    },
}))

const StepIconRoot = styled('div')<{
    ownerState: { completed?: boolean; active?: boolean };
}>(({ theme }) => ({
    border: `1px solid ${theme.palette.grey[400]}`,
    zIndex: 1,
    color: theme.palette.grey[400],
    width: "1.5rem",
    height: "1.5rem",
    fontSize: ".8rem",
    display: 'flex',
    borderRadius: '50%',
    justifyContent: 'center',
    alignItems: 'center',
    variants: [
        {
            props: ({ ownerState }) => ownerState.active,
            style: {
                border: "none",
                color: "#FFF",
                background: "#00BE8C"
            },
        },
        {
            props: ({ ownerState }) => ownerState.completed,
            style: {
                border: "none",
                color: "#FFF",
                background: "#00BE8C"
            },
        },
    ],
}));

function CustomStepIcon(props: StepIconProps) {
    const { active, completed, className, icon } = props;
    return (
        <StepIconRoot ownerState={{ completed, active }} className={className}>
            {icon}
        </StepIconRoot>
    );
}


interface Props {
    stepActive?: number;
    steps?: string[];
}

const Steps: FC<Props> = ({ stepActive = 0, steps = [] }) => {
    return (
        <>
            <StyledStepper activeStep={stepActive} connector={null} >
                {steps.map((label) => (
                    <Step key={label}>
                        <StepLabel slots={{
                            stepIcon: CustomStepIcon
                        }} >{label}</StepLabel>
                    </Step>
                ))}
            </StyledStepper>
        </>
    )
}

export default Steps