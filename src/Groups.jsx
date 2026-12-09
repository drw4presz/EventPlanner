import { useState } from "react";
import GroupDashboard from "./GroupDashboard.jsx";


function Groups({ groups, setGroups }) {
    const [groupInput, setGroupInput] = useState("");
    const [memberInput, setMemberInput] = useState("");
    const [selectedGroup, setSelectedGroup] = useState(null);
    const [activeGroup, setActiveGroup] = useState(null);

    function addGroup() {
        if (!groupInput.trim()) return;

        setGroups([...groups, {
            id: crypto.randomUUID(),
            name: groupInput.trim(),
            members: [],
            tasks: [],
            events: []
        }]);

        setGroupInput("");
    }

    function deleteGroup(id) {
        setGroups(groups.filter(group => group.id !== id));

        if (selectedGroup === id) {
            setSelectedGroup(null);
        }
    }

    function updateGroup(id, changes) {
    setGroups(previousGroups =>
        previousGroups.map(group =>
            group.id === id
                ? { ...group, ...changes }
                : group
        )
    );
}

    const currentGroup = groups.find(group => group.id === activeGroup);

if (currentGroup) {
    return (
        <GroupDashboard
            key={currentGroup.id}
            group={currentGroup}
            updateGroup={updateGroup}
            onBack={() => setActiveGroup(null)}
        />
    );
}

    function addMember(id) {
        if (!memberInput.trim()) return;

        setGroups(groups.map(group =>
            group.id === id
                ? {
                    ...group,
                    members: [...group.members, {
                        id: crypto.randomUUID(),
                        name: memberInput.trim()
                    }]
                }
                : group
        ));

        setMemberInput("");
    }

    function removeMember(groupId, memberId) {
        setGroups(groups.map(group =>
            group.id === groupId
                ? {
                    ...group,
                    members: group.members.filter(
                        member => member.id !== memberId
                    )
                }
                : group
        ));
    }

    return (
        <section>
            <h2>My Groups</h2>
            <p>Organize your teams and manage group members.</p>

            <div className="input-row">
                <input
                    placeholder="Enter group name..."
                    value={groupInput}
                    onChange={e => setGroupInput(e.target.value)}
                />

                <button onClick={addGroup}>
                    Create Group
                </button>
            </div>

            <div className="group-list">
                {groups.map(group => (
                    <article className="group-card" key={group.id}>
                        <div className="group-header">
                            <div>
                                <h3>{group.name}</h3>
                                <p>{group.members.length} members</p>
                            </div>

                            <button onClick={() => setActiveGroup(group.id)}>Open Dashboard</button>

                            <button onClick={() => {
                                setSelectedGroup(
                                    selectedGroup === group.id
                                        ? null : group.id
                                );
                                setMemberInput("");
                            }}>
                                {selectedGroup === group.id
                                    ? "Close" : "Manage"}
                            </button>

                            <button
                                className="delete-button"
                                onClick={() => deleteGroup(group.id)}
                            >
                                Delete
                            </button>
                        </div>

                        {selectedGroup === group.id && (
                            <div className="group-members">
                                <div className="input-row">
                                    <input
                                        placeholder="Enter member name..."
                                        value={memberInput}
                                        onChange={e =>
                                            setMemberInput(e.target.value)
                                        }
                                    />

                                    <button onClick={() => addMember(group.id)}>
                                        Add Member
                                    </button>
                                </div>

                                {group.members.map(member => (
                                    <div
                                        className="task-card"
                                        key={member.id}
                                    >
                                        <span>{member.name}</span>

                                        <button onClick={() =>
                                            removeMember(group.id, member.id)
                                        }>
                                            Remove
                                        </button>
                                    </div>
                                ))}
                            </div>
                        )}
                    </article>
                ))}
            </div>
        </section>
    );
}

export default Groups;