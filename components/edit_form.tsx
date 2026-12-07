/* eslint-disable react-hooks/set-state-in-effect */
"use client"

import Form from "next/form";
import Image from "next/image";
import { useActionState, useEffect, useRef, useState } from "react";
import { updateTask } from "@/actions/update_task";
import DeleteButton from "./delete_button";
import type { Status } from "@/src/generated/enums";
import { ICONS, STATUSES, type ActionState } from "@/lib/validation";
import FieldError from "./field_error";

type EditTaskFormProps = {
    closeForm: () => void;
    task: {
        title: string;
        description: string | null;
        icon: string;
        status: Status;
        authorId: string;
        idTask: number;
    };
};

const initialState: ActionState = {};

const ICON_LABELS: Record<(typeof ICONS)[number], string> = {
    "/joystick.svg": "Console",
    "/online-learning.svg": "Study",
    "/pingpong.svg": "Play",
    "/weightlifting.svg": "Exercise",
    "/ironing-board.svg": "Cleaning",
    "/coffee-cup.svg": "Relax",
};

const STATUS_LABELS: Record<(typeof STATUSES)[number], string> = {
    TODO: "In Progress",
    WONT_DO: "Won't do",
    COMPLETED: "Completed",
};

const STATUS_ICONS: Record<(typeof STATUSES)[number], string> = {
    TODO: "Time_atack_duotone.svg",
    WONT_DO: "close_ring_duotone.svg",
    COMPLETED: "Done_round_duotone.svg",
};

const STATUS_BG: Record<(typeof STATUSES)[number], string> = {
    TODO: "bg-(--color-1-dark)",
    WONT_DO: "bg-(--color-3-dark)",
    COMPLETED: "bg-(--color-4-dark)",
};

const normalizeIcon = (icon: string) => (icon.startsWith("/") ? icon : `/${icon}`);

export default function EditTaskForm({ closeForm, task }: EditTaskFormProps) {
    const [state, action, pending] = useActionState(updateTask, initialState)
    const previous = useRef(state)

    const [title, setTitle] = useState("")
    const [description, setDescription] = useState("")
    const [icon, setIcon] = useState("")
    const [status, setStatus] = useState<Status>("TODO")

    useEffect(() => {
        if (state !== previous.current) {
            previous.current = state
            if (state.success) closeForm()
        }
    }, [state, closeForm])

    useEffect(() => {
        setTitle(task.title)
        setDescription(task.description ?? "")
        setIcon(normalizeIcon(task.icon))
        setStatus(task.status)
    }, [task])

    return (
        <Form action={action} className="flex flex-col h-full justify-between overflow-auto">
            <div className="flex flex-col items-start gap-1">
                <label htmlFor="title" className="font-medium">Task name</label>
                <input
                    type="text"
                    id="title"
                    name="title"
                    placeholder="Task name"
                    maxLength={100}
                    value={title}
                    onChange={(event) => setTitle(event.target.value)}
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
                    value={description}
                    onChange={(event) => setDescription(event.target.value)}
                    aria-invalid={!!state.fieldErrors?.description}
                    className="border rounded-sm p-2 h-40 w-full"
                ></textarea>
                <FieldError messages={state.fieldErrors?.description} />
                <input type="hidden" name="idTask" value={task.idTask} />
                <p>Icon</p>
                <div className="flex gap-2">
                    {ICONS.map((iconValue) => (
                        <label key={iconValue} className="cursor-pointer p-3 bg-zinc-400 rounded-xl has-checked:bg-(--color-1) hover:bg-(--color-1)">
                            <input
                                type="radio"
                                name="icon"
                                value={iconValue}
                                checked={icon === iconValue}
                                onChange={(event) => setIcon(event.target.value)}
                                className="hidden"
                            />
                            <Image src={iconValue} alt={ICON_LABELS[iconValue]} width={'25'} height={'25'} />
                        </label>
                    ))}
                </div>
                <FieldError messages={state.fieldErrors?.icon} />
                <p>Status</p>
                <div className="w-full columns-1 md:columns-2 mb-2">
                    {STATUSES.map((statusValue) => (
                        <label key={statusValue} className="border-2 border-zinc-400 rounded-2xl p-2 flex items-center gap-2 cursor-pointer hover:border-blue-600 justify-between has-checked:border-blue-600 mb-2">
                            <input
                                type="radio"
                                name="status"
                                className="hidden peer"
                                value={statusValue}
                                checked={status === statusValue}
                                onChange={(event) => setStatus(event.target.value as Status)}
                            />
                            <Image src={STATUS_ICONS[statusValue]} alt={STATUS_LABELS[statusValue]} width={20} height={20} className={`${STATUS_BG[statusValue]} rounded-2xl p-3 w-fit`} />
                            <p>{STATUS_LABELS[statusValue]}</p>
                            <Image src={'Done_round.svg'} alt='done' width={20} height={20} className="peer-checked:bg-blue-600 peer-checked:visible rounded-full invisible" />
                        </label>
                    ))}
                </div>
                <FieldError messages={state.fieldErrors?.status} />
            </div>
            <div className="flex flex-col items-end gap-2">
                <FieldError messages={state.error ? [state.error] : undefined} />
                <div className="flex relative self-end gap-6">
                    <DeleteButton idTask={task.idTask} />
                    <button
                        type="submit"
                        disabled={pending}
                        className="flex items-center gap-2 bg-blue-600 px-6 py-2 rounded-full cursor-pointer text-white disabled:opacity-60"
                    >
                        {pending ? "Saving..." : "Save"}
                        <Image src={'Done_round.svg'} alt='submit' width={25} height={25} />
                    </button>
                </div>
            </div>
        </Form>
    )
}
