const fs = require('fs');
const pool = require('../database');

async function blacklist(interaction) {

    const user = interaction.options.getUser('user');
    const reason = interaction.options.getString('reason');

    const template = JSON.parse(
        fs.readFileSync('./templates/blacklist.json')
    );

    await pool.query(
        `INSERT INTO blacklists
        (user_id, reason, reviewer_id)
        VALUES ($1,$2,$3)`,
        [
            user.id,
            reason,
            interaction.user.id
        ]
    );

    const embed = {
        color: template.color,
        title: template.title,
        description:
            `**Discord User:** <@${user.id}>\n` +
            `**Discord ID:** ${user.id}`,
        fields: [
            {
                name: 'Reason for Blacklist',
                value: reason
            },
            {
                name: 'Date of Blacklist',
                value: new Date().toLocaleDateString('en-GB'),
                inline: true
            },
            {
                name: 'Final Review',
                value: `<@${interaction.user.id}>`,
                inline: true
            },
            {
                name: 'Appeal Process',
                value: template.appeal_text
            }
        ]
    };

    await interaction.channel.send({
        content: '@everyone',
        embeds: [embed]
    });

    await interaction.reply({
        content: 'Blacklist added.',
        ephemeral: true
    });
}
