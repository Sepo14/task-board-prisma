"use client"

import Form from "next/form";
import Image from "next/image";
import { useActionState, useEffect, useRef } from "react";
import { createTask } from "@/actions/create_task";
import { ICONS, type ActionState } from "@/lib/validation";
import FieldError from "./field_error";

const initialState: ActionState = {};

const ICON_LABELS: Record<(typeof ICONS)[number], string> = {
    "/joystick.svg": "Console",
    "/online-learning.svg": "Study",
    "/pingpong.svg": "Play",
    "/weightlifting.svg": "Exercise",
    "/ironing-board.svg": "Cleaning",
    "/coffee-cup.svg": "Relax",
};

export default function CreateTaskForm({ closeForm }: { closeForm: () => void }) {
    const [state, action, pending] = useActionState(createTask, initialState)
    const previous = useRef(state)

    useEffect(() => {
        if (state !== previous.current) {
            previous.current = state
            if (state.success) closeForm()
        }
    }, [state, closeForm])

    return (
        <Form action={action} className="flex flex-col h-full justify-between">
            <div className="flex flex-col items-start gap-1">
                <label htmlFor="title" className="font-medium">Task name</label>
                <input
                    type="text"
                    id="title"
                    name="title"
                    placeholder="Task name"
                    maxLength={100}
                    aria-invalid={!!state.fieldErrors?.title}
                    className="border rounded-sm p-2 w-full"
                />
                <FieldError messages={state.fieldErrors?.title} />
                <label htmlFor="description">Description</label>
                <textarea
                    name="description"
                    id="description"
                    placeholder="Description"
                    maxLength={500}
                    aria-invalid={!!state.fieldErrors?.description}
                    className="border rounded-sm p-2 h-40 w-full"
                ></textarea>
                <FieldError messages={state.fieldErrors?.description} />
                <p>Icon</p>
                <div className="flex gap-2">
                    {ICONS.map((icon) => (
                        <label key={icon} className="cursor-pointer p-3 bg-zinc-400 rounded-xl has-checked:bg-(--color-1) hover:bg-(--color-1)">
                            <input type="radio" name="icon" value={icon} className="hidden" />
                            <Image src={icon} alt={ICON_LABELS[icon]} width={'25'} height={'25'} />
                        </label>
                    ))}
                </div>
                <FieldError messages={state.fieldErrors?.icon} />
            </div>
            <div className="flex flex-col items-end gap-2">
                <FieldError messages={state.error ? [state.error] : undefined} />
                <button
                    type="submit"
                    disabled={pending}
                    className="flex items-center gap-2 bg-blue-600 px-6 py-2 rounded-full cursor-pointer text-white disabled:opacity-60"
                >
                    {pending ? "Saving..." : "Save"}
                    <Image src={'Done_round.svg'} alt='submit' width={25} height={25} />
                </button>
            </div>
        </Form>
    )
}
